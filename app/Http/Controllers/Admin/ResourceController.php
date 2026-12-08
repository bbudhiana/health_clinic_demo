<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\ImageUpload;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ResourceController extends Controller
{
    public function index(string $resource): Response
    {
        $config = $this->config($resource);
        $modelClass = $config['model'];

        $items = $modelClass::query()
            ->when($config['order'] ?? null, fn ($query, string $order) => $query->orderBy($order))
            ->latest('id')
            ->get();

        unset($config['model']);

        return Inertia::render('admin/resources', [
            'resource' => $resource,
            'config' => $config,
            'items' => $items,
        ]);
    }

    public function store(Request $request, string $resource): RedirectResponse
    {
        $config = $this->config($resource);
        $modelClass = $config['model'];
        /** @var Model $model */
        $model = new $modelClass;
        $data = $this->validated($request, $config);
        $data = $this->withSlug($modelClass, $data, null);

        $model->fill($data)->save();

        return redirect()->route('admin.resources.index', $resource)
            ->with('success', ucfirst($config['singular']).' created.');
    }

    public function update(Request $request, string $resource, int $id): RedirectResponse
    {
        $config = $this->config($resource);
        $modelClass = $config['model'];
        /** @var Model $model */
        $model = $modelClass::query()->findOrFail($id);
        $data = $this->validated($request, $config, $model);
        $data = $this->withSlug($modelClass, $data, $model->getKey());

        $model->fill($data)->save();

        return redirect()->route('admin.resources.index', $resource)
            ->with('success', ucfirst($config['singular']).' updated.');
    }

    public function destroy(string $resource, int $id): RedirectResponse
    {
        $config = $this->config($resource);
        $modelClass = $config['model'];
        $modelClass::query()->findOrFail($id)->delete();

        return redirect()->route('admin.resources.index', $resource)
            ->with('success', ucfirst($config['singular']).' deleted.');
    }

    /**
     * @return array<string, mixed>
     */
    private function config(string $resource): array
    {
        $config = config("admin.resources.{$resource}");

        abort_if(! is_array($config), 404);

        return $config;
    }

    /**
     * @param  array<string, mixed>  $config
     * @return array<string, mixed>
     */
    private function validated(Request $request, array $config, ?Model $model = null): array
    {
        $data = [];
        $rules = [];

        foreach ($config['fields'] as $field) {
            $name = $field['name'];

            if ($field['type'] === 'image') {
                $rules[$name.'_file'] = ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,avif', 'max:5120'];
                $rules[$name] = ['nullable', 'string', 'max:2048'];

                continue;
            }

            if ($field['type'] === 'toggle') {
                continue;
            }

            $rules[$name] = $field['rules'] ?? ['nullable', 'string', 'max:5000'];
        }

        if ($rules !== []) {
            $request->validate($rules);
        }

        foreach ($config['fields'] as $field) {
            $name = $field['name'];

            if ($field['type'] === 'toggle') {
                $data[$name] = $request->boolean($name);
            } elseif ($field['type'] === 'image') {
                if ($request->hasFile($name.'_file')) {
                    $data[$name] = ImageUpload::store($request->file($name.'_file'));
                } elseif ($request->filled($name)) {
                    $data[$name] = $request->input($name);
                } elseif ($model === null) {
                    $data[$name] = null;
                }
            } elseif ($field['type'] === 'number') {
                $data[$name] = (int) $request->input($name, 0);
            } else {
                $data[$name] = $request->input($name);
            }
        }

        return $data;
    }

    /**
     * @param  class-string<Model>  $modelClass
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function withSlug(string $modelClass, array $data, ?int $ignoreId): array
    {
        if (! array_key_exists('slug', $data)) {
            return $data;
        }

        $base = Str::slug((string) ($data['slug'] ?: ($data['title'] ?? '')));

        if ($base === '') {
            return $data;
        }

        $slug = $base;
        $suffix = 1;

        while ($modelClass::query()->where('slug', $slug)->when($ignoreId, fn ($query, int $id) => $query->where('id', '!=', $id))->exists()) {
            $slug = $base.'-'.(++$suffix);
        }

        $data['slug'] = $slug;

        return $data;
    }
}
