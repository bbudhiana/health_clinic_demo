<?php

use App\Models\Setting;
use App\Models\Treatment;
use App\Support\Content;

it('answers a price question from the clinic catalogue and logs the exchange', function () {
    Treatment::query()->create([
        'title' => 'Signature Facial',
        'slug' => 'signature-facial',
        'category' => 'Face',
        'price' => '¥28,000',
        'is_active' => true,
    ]);

    $response = $this->postJson('/chat', ['message' => 'How much does a facial cost?']);

    $response->assertOk()
        ->assertJsonStructure(['reply', 'session_id']);

    expect($response->json('reply'))->toContain('Signature Facial');

    $this->assertDatabaseHas('chat_messages', ['role' => 'user', 'message' => 'How much does a facial cost?']);
    $this->assertDatabaseHas('chat_messages', ['role' => 'assistant', 'session_id' => $response->json('session_id')]);
});

it('continues the same session when a session id is provided', function () {
    $this->postJson('/chat', ['message' => 'What are your opening hours?', 'session_id' => 'session-123'])
        ->assertOk()
        ->assertJsonPath('session_id', 'session-123');
});

it('takes the concierge offline when disabled in settings', function () {
    Content::forget();

    Setting::query()->updateOrCreate(
        ['key' => 'chatbot_enabled'],
        ['value' => '0', 'group' => 'chatbot'],
    );

    Content::forget();

    $response = $this->postJson('/chat', ['message' => 'Hello']);

    $response->assertOk();
    expect($response->json('reply'))->toContain('offline');
});

it('validates the chat message', function () {
    $this->postJson('/chat', ['message' => ''])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('message');
});
