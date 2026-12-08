<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        foreach (config('content.groups', []) as $group => $config) {
            foreach ($config['fields'] as $field) {
                Setting::query()->firstOrCreate(
                    ['key' => $field['key']],
                    ['value' => (string) $field['default'], 'group' => $group],
                );
            }
        }
    }
}
