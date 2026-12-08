<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

#[Fillable(['session_id', 'role', 'message'])]
class ChatMessage extends Model
{
    /**
     * @return Collection<int, array{session_id: string, messages: Collection<int, ChatMessage>, preview: string, last_at: Carbon}>
     */
    public static function recentSessions(int $limit = 20): Collection
    {
        return self::query()
            ->latest('id')
            ->limit(300)
            ->get()
            ->groupBy('session_id')
            ->map(function (Collection $messages, string $sessionId): array {
                $messages = $messages->reverse()->values();

                return [
                    'session_id' => $sessionId,
                    'messages' => $messages,
                    'preview' => (string) $messages->firstWhere('role', 'user')?->message,
                    'last_at' => $messages->last()?->created_at,
                ];
            })
            ->sortByDesc('last_at')
            ->take($limit)
            ->values();
    }
}
