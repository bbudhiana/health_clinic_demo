<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\ChatMessage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        if (Appointment::query()->exists()) {
            return;
        }

        $appointments = [
            ['name' => 'Emily Carter', 'email' => 'emily.carter@example.com', 'phone' => '+81 80 1234 5678', 'treatment' => 'Signature Facial', 'preferred_date' => now()->addDays(3), 'message' => 'Visiting Tokyo next week — would love a consultation.', 'status' => 'new', 'created_at' => now()->subHours(5)],
            ['name' => 'Kenji Watanabe', 'email' => 'kenji.w@example.com', 'phone' => '+81 90 9876 5432', 'treatment' => 'Skin Rejuvenation', 'preferred_date' => now()->addDays(6), 'message' => 'Interested in treatment for pigmentation.', 'status' => 'new', 'created_at' => now()->subDay()],
            ['name' => 'Sophie Martin', 'email' => 'sophie.m@example.com', 'phone' => '+33 6 12 34 56 78', 'treatment' => 'Injectables & Fillers', 'preferred_date' => now()->addDays(10), 'message' => 'English consultation please.', 'status' => 'contacted', 'created_at' => now()->subDays(2)],
            ['name' => 'Yuki Sato', 'email' => 'yuki.sato@example.com', 'phone' => '+81 70 1111 2222', 'treatment' => 'IV Wellness', 'preferred_date' => now()->addDays(4), 'message' => 'Would like to know more about the IV menu.', 'status' => 'confirmed', 'created_at' => now()->subDays(4)],
            ['name' => 'Daniel Kim', 'email' => 'daniel.kim@example.com', 'phone' => '+82 10 5555 7777', 'treatment' => 'Regenerative Medicine', 'preferred_date' => now()->addDays(14), 'message' => 'Referred by a friend. Interested in biostimulation.', 'status' => 'closed', 'created_at' => now()->subDays(7)],
        ];

        foreach ($appointments as $appointment) {
            $createdAt = $appointment['created_at'];
            unset($appointment['created_at']);

            Appointment::query()->create($appointment)
                ->forceFill(['created_at' => $createdAt])
                ->save();
        }

        $session = (string) Str::uuid();
        $messages = [
            ['role' => 'user', 'message' => 'Do you have parking nearby?'],
            ['role' => 'assistant', 'message' => 'There are several paid parking spaces within a two-minute walk of the clinic. We are also three minutes from Ginza Station, Exit A5.'],
            ['role' => 'user', 'message' => 'What is the price of the signature facial?'],
            ['role' => 'assistant', 'message' => 'The Signature Facial starts from ¥28,000 and lasts about 75 minutes. A consultation confirms whether it is the right fit for your skin.'],
        ];

        foreach ($messages as $index => $message) {
            ChatMessage::query()->create([
                'session_id' => $session,
                'role' => $message['role'],
                'message' => $message['message'],
            ])->forceFill(['created_at' => now()->subHours(3)->addMinutes($index * 2)])->save();
        }
    }
}
