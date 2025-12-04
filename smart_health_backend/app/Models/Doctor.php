<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Schedule;

class Doctor extends Model
{
    protected $fillable = [
        'user_id',
        'specialization',
        'license_number',
        'consultation_fee',
        'is_active'
    ];

    // A doctor belongs to a user (profile/account)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // A doctor has many schedules
    public function schedules()
    {
        return $this->hasMany(Schedule::class);
    }

    // If you want appointments later, uncomment:
    /*
    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
    */
}
