<?php

use App\Models\Appointment;
use App\Models\Treatment;
use Inertia\Testing\AssertableInertia;

it('renders the public pages', function (string $uri, string $component) {
    $this->get($uri)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component($component)
            ->has('content'));
})->with([
    ['/', 'home'],
    ['/about', 'about'],
    ['/treatments', 'treatments/index'],
    ['/contact', 'contact'],
]);

it('renders a treatment page only when it is active', function () {
    $active = Treatment::query()->create([
        'title' => 'Signature Facial',
        'slug' => 'signature-facial',
        'category' => 'Face',
        'is_active' => true,
    ]);

    $hidden = Treatment::query()->create([
        'title' => 'Paused Treatment',
        'slug' => 'paused-treatment',
        'category' => 'Face',
        'is_active' => false,
    ]);

    $this->get("/treatments/{$active->slug}")
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('treatments/show')
            ->where('treatment.slug', 'signature-facial'));

    $this->get("/treatments/{$hidden->slug}")->assertNotFound();
});

it('stores a consultation request and flashes a confirmation', function () {
    $this->from('/contact')
        ->post('/appointments', [
            'name' => 'Aiko Test',
            'email' => 'aiko@example.com',
            'phone' => '+81 3 5555 0142',
            'treatment' => 'Signature Facial',
            'preferred_date' => now()->addWeek()->toDateString(),
            'message' => 'I would like a first consultation.',
        ])
        ->assertRedirect('/contact')
        ->assertSessionHas('success');

    $this->assertDatabaseHas('appointments', [
        'name' => 'Aiko Test',
        'email' => 'aiko@example.com',
        'status' => 'new',
    ]);
});

it('rejects an invalid consultation request', function () {
    $this->from('/contact')
        ->post('/appointments', [
            'name' => '',
            'email' => 'not-an-email',
            'preferred_date' => now()->subWeek()->toDateString(),
        ])
        ->assertRedirect('/contact')
        ->assertSessionHasErrors(['name', 'email', 'preferred_date']);

    expect(Appointment::query()->count())->toBe(0);
});
