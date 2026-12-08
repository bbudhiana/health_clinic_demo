<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class ImageUpload
{
    public static function store(UploadedFile $file): string
    {
        $directory = public_path('uploads');

        if (! is_dir($directory)) {
            mkdir($directory, 0755, true);
        }

        $name = Str::random(16).'.'.($file->guessExtension() ?: 'jpg');
        $file->move($directory, $name);

        return '/uploads/'.$name;
    }
}
