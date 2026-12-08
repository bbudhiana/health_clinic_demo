<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('demo:reset --force')
    ->cron(config('demo.reset_cron'))
    ->withoutOverlapping()
    ->when(fn (): bool => config('demo.reset_enabled'));
