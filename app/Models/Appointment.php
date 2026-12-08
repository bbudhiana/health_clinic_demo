<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'email', 'phone', 'treatment', 'preferred_date', 'message', 'status'])]
class Appointment extends Model
{
    protected function casts(): array
    {
        return [
            'preferred_date' => 'date',
        ];
    }
}
