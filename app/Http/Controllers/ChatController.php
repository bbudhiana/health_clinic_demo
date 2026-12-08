<?php

namespace App\Http\Controllers;

use App\Models\ChatMessage;
use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Treatment;
use App\Support\Content;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Throwable;

class ChatController extends Controller
{
    public function reply(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'message' => ['required', 'string', 'max:1000'],
            'session_id' => ['nullable', 'string', 'max:64'],
        ]);

        $sessionId = ($validated['session_id'] ?? null) ?: (string) Str::uuid();
        $message = trim($validated['message']);

        ChatMessage::query()->create([
            'session_id' => $sessionId,
            'role' => 'user',
            'message' => $message,
        ]);

        if (! Content::get('chatbot_enabled')) {
            return response()->json([
                'reply' => 'Our AI concierge is currently offline. Please contact us at '.Content::get('contact_phone').' or use the booking form.',
                'session_id' => $sessionId,
            ]);
        }

        $reply = $this->askModel($sessionId, $message) ?? $this->fallbackReply($message);

        ChatMessage::query()->create([
            'session_id' => $sessionId,
            'role' => 'assistant',
            'message' => $reply,
        ]);

        return response()->json([
            'reply' => $reply,
            'session_id' => $sessionId,
        ]);
    }

    private function askModel(string $sessionId, string $message): ?string
    {
        $key = config('services.openai.key');

        if (blank($key)) {
            return null;
        }

        $history = ChatMessage::query()
            ->where('session_id', $sessionId)
            ->latest('id')
            ->limit(8)
            ->get()
            ->reverse()
            ->map(fn (ChatMessage $chat): array => [
                'role' => $chat->role,
                'content' => $chat->message,
            ])
            ->all();

        try {
            $response = Http::withToken($key)
                ->timeout(25)
                ->post(rtrim(config('services.openai.base_url'), '/').'/chat/completions', [
                    'model' => config('services.openai.model'),
                    'temperature' => 0.6,
                    'max_tokens' => 400,
                    'messages' => [
                        [
                            'role' => 'system',
                            'content' => Content::get('chatbot_system_prompt')."\n\nClinic reference information:\n".$this->knowledge(),
                        ],
                        ...$history,
                    ],
                ]);

            if (! $response->successful()) {
                return null;
            }

            $reply = trim((string) $response->json('choices.0.message.content'));

            return $reply !== '' ? $reply : null;
        } catch (Throwable) {
            return null;
        }
    }

    private function knowledge(): string
    {
        $treatments = Treatment::query()->active()->ordered()->get()
            ->map(fn (Treatment $treatment): string => sprintf(
                '- %s (%s, from %s, %s): %s',
                $treatment->title,
                $treatment->category,
                $treatment->price ?: 'price on consultation',
                $treatment->duration ?: 'duration on consultation',
                $treatment->excerpt,
            ))
            ->implode("\n");

        $team = Doctor::query()->active()->ordered()->get()
            ->map(fn (Doctor $doctor): string => "- {$doctor->name}, {$doctor->role}")
            ->implode("\n");

        $faqs = Faq::query()->active()->ordered()->get()
            ->map(fn (Faq $faq): string => "Q: {$faq->question}\nA: {$faq->answer}")
            ->implode("\n\n");

        return implode("\n\n", [
            'CLINIC: '.Content::get('site_full_name').', '.str_replace("\n", ', ', Content::get('contact_address')),
            'PHONE: '.Content::get('contact_phone').' · EMAIL: '.Content::get('contact_email'),
            'HOURS: '.Content::get('hours_weekday').' / '.Content::get('hours_saturday').' / '.Content::get('hours_sunday'),
            "TREATMENTS:\n".$treatments,
            "TEAM:\n".$team,
            "FAQS:\n".$faqs,
        ]);
    }

    private function fallbackReply(string $message): string
    {
        $text = mb_strtolower($message);
        $phone = Content::get('contact_phone');
        $email = Content::get('contact_email');

        if (Str::contains($text, ['hello', 'hi ', 'hey', 'こんにちは', 'good morning', 'good evening'])) {
            return Content::get('chatbot_greeting');
        }

        if (Str::contains($text, ['hour', 'open', 'close', 'time', '営業', 'schedule'])) {
            return implode("\n", [
                Content::get('hours_weekday'),
                Content::get('hours_saturday'),
                Content::get('hours_sunday'),
                '',
                'Concierge replies within one business day.',
            ]);
        }

        if (Str::contains($text, ['where', 'address', 'location', 'access', 'station', 'map', '住所', '場所'])) {
            return str_replace("\n", "\n", Content::get('contact_address'))
                ."\n\n".Content::get('contact_directions')
                ."\n\n".Content::get('contact_phone');
        }

        if (Str::contains($text, ['price', 'cost', 'fee', 'how much', 'pricing', '値段', '料金'])) {
            $prices = Treatment::query()->active()->ordered()->get()
                ->map(fn (Treatment $treatment): string => "{$treatment->title} — from {$treatment->price}")
                ->implode("\n");

            return "Treatment prices start from:\n\n{$prices}\n\nA personal consultation confirms the right plan and final quote.";
        }

        if (Str::contains($text, ['book', 'appointment', 'reserve', 'consult', '予約', 'schedule'])) {
            return "I would be glad to help you begin. You can request a consultation through our booking form, call {$phone}, or email {$email}. Our concierge will confirm within one business day.";
        }

        if (Str::contains($text, ['doctor', 'physician', 'team', 'who', '医師'])) {
            $team = Doctor::query()->active()->ordered()->get()
                ->map(fn (Doctor $doctor): string => "{$doctor->name} — {$doctor->role}")
                ->implode("\n");

            return "Our physicians:\n\n{$team}\n\nEvery treatment is physician-led.";
        }

        $matchedTreatment = $this->matchTreatment($text);

        if ($matchedTreatment) {
            return "{$matchedTreatment->title} — {$matchedTreatment->excerpt}\n\nFrom {$matchedTreatment->price} · {$matchedTreatment->duration}. We recommend a consultation to tailor the plan to you.";
        }

        $matchedFaq = $this->matchFaq($text);

        if ($matchedFaq) {
            return $matchedFaq->answer;
        }

        return "Thank you for your message. I can help with treatments, pricing, opening hours, our physicians and booking. For anything medical or personal, our concierge can arrange a consultation — {$phone} · {$email}.";
    }

    private function matchTreatment(string $text): ?Treatment
    {
        return Treatment::query()->active()->ordered()->get()->first(function (Treatment $treatment) use ($text): bool {
            $terms = array_filter(
                preg_split('/[^a-z0-9]+/', mb_strtolower($treatment->title.' '.$treatment->category)) ?: [],
                fn (string $term): bool => mb_strlen($term) > 3,
            );

            return Str::contains($text, $terms);
        });
    }

    private function matchFaq(string $text): ?Faq
    {
        $words = array_filter(
            preg_split('/[^a-z0-9]+/', $text) ?: [],
            fn (string $word): bool => mb_strlen($word) > 3,
        );

        $match = Faq::query()->active()->ordered()->get()
            ->map(function (Faq $faq) use ($words): array {
                $question = mb_strtolower($faq->question);
                $score = count(array_filter($words, fn (string $word): bool => str_contains($question, $word)));

                return ['faq' => $faq, 'score' => $score];
            })
            ->sortByDesc('score')
            ->first(fn (array $match): bool => $match['score'] >= 2);

        return $match['faq'] ?? null;
    }
}
