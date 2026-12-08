<?php

use App\Models\Appointment;
use App\Models\ChatMessage;
use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Setting;
use App\Models\Testimonial;
use App\Models\Treatment;
use App\Support\Content;

function heroEyebrowDefault(): string
{
    return collect(config('content.groups.home.fields'))->firstWhere('key', 'hero_eyebrow')['default'];
}

it('seeds every editable content field with its default', function () {
    $this->seed();

    expect(Setting::query()->count())->toBe(count(Content::fields()));
    expect(Setting::query()->where('key', 'hero_eyebrow')->value('value'))
        ->toBe(heroEyebrowDefault());
    expect(Setting::query()->where('key', 'chatbot_enabled')->value('value'))->toBe('1');
});

it('restores the initial demo state', function () {
    $this->seed();

    Treatment::query()->where('slug', 'signature-facial')->delete();
    Treatment::query()->create(['title' => 'Visitor Treatment', 'slug' => 'visitor-treatment', 'category' => 'Face', 'is_active' => true]);
    Faq::query()->delete();
    Doctor::query()->delete();
    Testimonial::query()->delete();
    Appointment::query()->create(['name' => 'Public Visitor', 'email' => 'visitor@example.com']);
    ChatMessage::query()->create(['session_id' => 'visitor-session', 'role' => 'user', 'message' => 'Hello']);
    Setting::query()->where('key', 'hero_eyebrow')->update(['value' => 'Changed by a visitor']);
    Content::forget();

    $this->artisan('demo:reset', ['--force' => true])->assertSuccessful();

    expect(Treatment::query()->count())->toBe(6)
        ->and(Treatment::query()->where('slug', 'visitor-treatment')->exists())->toBeFalse()
        ->and(Faq::query()->count())->toBe(6)
        ->and(Doctor::query()->count())->toBe(3)
        ->and(Testimonial::query()->count())->toBe(4)
        ->and(Appointment::query()->count())->toBe(5)
        ->and(Appointment::query()->where('email', 'visitor@example.com')->exists())->toBeFalse()
        ->and(ChatMessage::query()->count())->toBe(4)
        ->and(Setting::query()->where('key', 'hero_eyebrow')->value('value'))
        ->toBe(heroEyebrowDefault());
});

it('asks for confirmation before resetting', function () {
    $this->artisan('demo:reset')
        ->expectsConfirmation('This will erase all enquiries, chats, catalogue edits and content changes. Continue?', 'no')
        ->assertFailed();

    expect(Appointment::query()->count())->toBe(0);
});
