<?php

use App\Models\Appointment;
use App\Models\Setting;
use App\Models\Treatment;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia;

it('redirects guests and blocks non administrators', function () {
    $this->get('/admin')->assertRedirect('/admin/login');

    $this->actingAs(User::factory()->create())
        ->get('/admin')
        ->assertForbidden();
});

it('signs an administrator in and shows the dashboard', function () {
    $admin = User::factory()->admin()->create([
        'email' => 'owner@lumiere.test',
        'password' => 'secret-password',
    ]);

    $this->post('/admin/login', [
        'email' => $admin->email,
        'password' => 'secret-password',
    ])->assertRedirect('/admin');

    $this->assertAuthenticatedAs($admin);

    $this->get('/admin')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component('admin/dashboard'));
});

it('refuses administrator access to a regular account', function () {
    $user = User::factory()->create([
        'email' => 'patient@lumiere.test',
        'password' => 'secret-password',
    ]);

    $this->post('/admin/login', [
        'email' => $user->email,
        'password' => 'secret-password',
    ])->assertSessionHasErrors('email');

    $this->assertGuest();
});

it('saves editable homepage content and the chatbot toggle', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post('/admin/content/home', [
            'hero_eyebrow' => 'Quiet luxury · Ginza',
            'hero_title' => 'The art of beauty,',
        ])
        ->assertRedirect()
        ->assertSessionHas('success');

    expect(Setting::query()->where('key', 'hero_eyebrow')->value('value'))
        ->toBe('Quiet luxury · Ginza');

    $this->actingAs($admin)
        ->post('/admin/content/chatbot', ['chatbot_greeting' => 'Hello from Miu'])
        ->assertRedirect();

    expect(Setting::query()->where('key', 'chatbot_enabled')->value('value'))->toBe('0');
});

it('replaces a content image with an upload', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post('/admin/content/home', [
            'hero_eyebrow' => 'Quiet luxury · Ginza',
            'hero_image_file' => UploadedFile::fake()->image('hero.jpg'),
        ])
        ->assertRedirect();

    $path = Setting::query()->where('key', 'hero_image')->value('value');

    expect($path)->toStartWith('/uploads/');

    @unlink(public_path($path));
});

it('creates, updates and deletes a treatment', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->post('/admin/treatments', [
            'title' => 'Signature Facial',
            'category' => 'Face',
            'price' => '¥28,000',
            'is_active' => '1',
        ])
        ->assertRedirect('/admin/treatments');

    $treatment = Treatment::query()->firstOrFail();

    expect($treatment->slug)->toBe('signature-facial')
        ->and($treatment->is_active)->toBeTrue();

    $this->actingAs($admin)
        ->post("/admin/treatments/{$treatment->id}", [
            'title' => 'Refined Signature Facial',
            'category' => 'Face',
            'is_active' => '1',
        ])
        ->assertRedirect('/admin/treatments');

    expect($treatment->refresh()->title)->toBe('Refined Signature Facial');

    $this->actingAs($admin)
        ->delete("/admin/treatments/{$treatment->id}")
        ->assertRedirect('/admin/treatments');

    $this->assertDatabaseMissing('treatments', ['id' => $treatment->id]);
});

it('manages enquiries from the inbox', function () {
    $admin = User::factory()->admin()->create();
    $appointment = Appointment::query()->create([
        'name' => 'Emily Carter',
        'email' => 'emily@example.com',
    ]);

    $this->actingAs($admin)
        ->post("/admin/inbox/{$appointment->id}/status", ['status' => 'confirmed'])
        ->assertRedirect();

    expect($appointment->refresh()->status)->toBe('confirmed');

    $this->actingAs($admin)
        ->delete("/admin/inbox/{$appointment->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('appointments', ['id' => $appointment->id]);
});
