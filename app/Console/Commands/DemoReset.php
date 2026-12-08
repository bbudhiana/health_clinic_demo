<?php

namespace App\Console\Commands;

use App\Models\Appointment;
use App\Models\ChatMessage;
use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Setting;
use App\Models\Testimonial;
use App\Models\Treatment;
use App\Support\Content;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class DemoReset extends Command
{
    protected $signature = 'demo:reset
        {--force : Run without asking for confirmation (used by the scheduler)}';

    protected $description = 'Restore the website content, catalogue, demo enquiries and chat history to their initial seeded state';

    public function handle(): int
    {
        if (! $this->option('force') && ! $this->confirm('This will erase all enquiries, chats, catalogue edits and content changes. Continue?')) {
            $this->components->warn('Reset cancelled.');

            return self::FAILURE;
        }

        DB::transaction(function (): void {
            ChatMessage::query()->delete();
            Appointment::query()->delete();
            Setting::query()->delete();
            Faq::query()->delete();
            Testimonial::query()->delete();
            Doctor::query()->delete();
            Treatment::query()->delete();

            $this->call('db:seed', ['--force' => true]);
        });

        File::delete(File::glob(public_path('uploads/*')));

        Content::forget();

        $this->components->info('Demo data reset to its initial state.');

        return self::SUCCESS;
    }
}
