<?php

namespace App\Models;
use Laravel\Sanctum\HasApiTokens;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasApiTokens;
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',           // ← ADD THIS
        'role',            // ← ADD THIS
        'specialization',  // ← ADD THIS
        'license_number',  // ← ADD THIS
        'hospital_affiliation' // ← ADD THIS
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // A user can be a doctor (One-to-One)
    public function doctor()
    {
        return $this->hasOne(Doctor::class);
    }

    // A user can have many appointments as a patient (One-to-Many)
    public function appointments()
    {
        return $this->hasMany(Appointment::class, 'patient_id');
    }

    // A user can receive many notifications (One-to-Many)
    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }
}
