<?php

namespace App\Support;

use App\Models\Setting;

class Content
{
    /** @var array<string, mixed>|null */
    private static ?array $values = null;

    /**
     * Flat map of every editable key => value.
     *
     * @return array<string, mixed>
     */
    public static function all(): array
    {
        if (self::$values !== null) {
            return self::$values;
        }

        $stored = Setting::query()->pluck('value', 'key');
        $values = [];

        foreach (self::fields() as $field) {
            $value = $stored->get($field['key'], $field['default']);

            if ($field['type'] === 'toggle') {
                $value = (bool) $value;
            }

            $values[$field['key']] = $value;
        }

        return self::$values = $values;
    }

    public static function get(string $key, mixed $default = null): mixed
    {
        return self::all()[$key] ?? $default;
    }

    /**
     * @return array{label: string, description: string, fields: array<int, array<string, mixed>>}
     */
    public static function group(string $name): array
    {
        return config("content.groups.{$name}", []);
    }

    /**
     * Current values for a group, handy for the admin form.
     *
     * @return array<string, mixed>
     */
    public static function groupValues(string $name): array
    {
        $keys = array_column(self::group($name)['fields'] ?? [], 'key');

        return array_intersect_key(self::all(), array_flip($keys));
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function fields(): array
    {
        $fields = [];

        foreach (config('content.groups', []) as $group) {
            foreach ($group['fields'] as $field) {
                $field['group'] = $field['group'] ?? null;
                $fields[] = $field;
            }
        }

        return $fields;
    }

    /**
     * @param  array<int, array<string, mixed>>  $fields
     */
    public static function fieldsForGroup(string $name): array
    {
        return self::group($name)['fields'] ?? [];
    }

    public static function forget(): void
    {
        self::$values = null;
    }
}
