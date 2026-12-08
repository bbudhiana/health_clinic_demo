<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\ChatMessage;
use App\Models\Testimonial;
use App\Models\Treatment;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $start = now()->subDays(13)->startOfDay();

        $appointmentsByDay = Appointment::query()
            ->where('created_at', '>=', $start)
            ->get(['created_at'])
            ->groupBy(fn (Appointment $appointment): string => $appointment->created_at->format('Y-m-d'))
            ->map->count();

        $chart = collect(range(13, 0))->map(function (int $daysAgo) use ($appointmentsByDay): array {
            $date = now()->subDays($daysAgo);

            return [
                'label' => $date->format('M j'),
                'value' => $appointmentsByDay->get($date->format('Y-m-d'), 0),
            ];
        })->all();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'new_enquiries' => Appointment::query()->where('status', 'new')->count(),
                'treatments' => Treatment::query()->where('is_active', true)->count(),
                'testimonials' => Testimonial::query()->where('is_active', true)->count(),
                'conversations' => ChatMessage::query()->distinct('session_id')->count('session_id'),
            ],
            'chart' => $chart,
            'appointments' => Appointment::query()->latest()->limit(6)->get(),
            'chats' => ChatMessage::recentSessions(5),
        ]);
    }
}
