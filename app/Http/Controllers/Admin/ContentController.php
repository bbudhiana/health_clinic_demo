<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Content;
use App\Support\ImageUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContentController extends Controller
{
    public function show(string $group): Response
    {
        abort_unless(isset(config('content.groups')[$group]), 404);

        $config = Content::group($group);

        return Inertia::render('admin/content', [
            'group' => ['key' => $group, 'label' => $config['label'], 'description' => $config['description']],
            'fields' => $config['fields'],
            'values' => Content::groupValues($group),
        ]);
    }

    public function update(Request $request, string $group): RedirectResponse
    {
        abort_unless(isset(config('content.groups')[$group]), 404);

        $fields = Content::fieldsForGroup($group);
        $values = [];

        foreach ($fields as $field) {
            $key = $field['key'];

            if ($field['type'] === 'image') {
                $request->validate([
                    $key.'_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,avif', 'max:5120'],
                    $key => ['nullable', 'string', 'max:2048'],
                ]);

                if ($request->hasFile($key.'_file')) {
                    $values[$key] = ImageUpload::store($request->file($key.'_file'));
                } else {
                    $values[$key] = $request->input($key);
                }

                continue;
            }

            if ($field['type'] === 'toggle') {
                $values[$key] = $request->boolean($key) ? '1' : '0';

                continue;
            }

            $request->validate([$key => ['nullable', 'string', 'max:50000']]);
            $values[$key] = $request->input($key);
        }

        foreach ($values as $key => $value) {
            Setting::query()->updateOrCreate(
                ['key' => $key],
                ['value' => $value ?? '', 'group' => $group],
            );
        }

        Content::forget();

        return back()->with('success', 'Rendered content saved.');
    }
}
