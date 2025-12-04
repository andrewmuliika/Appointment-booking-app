<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{


    protected $fillable = [
        'name', 'description', 'duration_minutes', 'price'
    ];

    // 🔗 RELATIONSHIPS

    // A service can be in many appointments (One-to-Many)
    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
}
