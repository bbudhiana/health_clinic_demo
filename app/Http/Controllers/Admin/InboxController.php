<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\ChatMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class InboxController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/inbox', [
            'appointments' => Appointment::query()->latest()->limit(200)->get(),
            'chats' => ChatMessage::recentSessions(30),
            'statuses' => ['new', 'contacted', 'confirmed', 'closed'],
        ]);
    }

    public function updateStatus(Request $request, Appointment $appointment): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,contacted,confirmed,closed'],
        ]);

        $appointment->update($validated);

        return back()->with('success', 'Enquiry status updated.');
    }

    public function destroy(Appointment $appointment): RedirectResponse
    {
        $appointment->delete();

        return back()->with('success', 'Enquiry deleted.');
    }
}
