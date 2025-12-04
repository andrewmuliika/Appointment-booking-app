<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    protected $fillable = [
        // Patient information
        'patient_id',
        'patient_name',
        'patient_email',
        'patient_phone',

        // Doctor information
        'doctor_id',

        // Appointment details
        'appointment_date',
        'appointment_time',
        'reason',
        'notes'
    ];

    // 🔗 RELATIONSHIPS

    // An appointment belongs to a patient (User) (Many-to-One)
    public function patient()
    {
        return $this->belongsTo(User::class, 'patient_id');
    }

    // An appointment belongs to a doctor (Many-to-One)
    // Updated to use User model since doctors are in users table
    public function doctor()
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }

    // An appointment can have many notifications (One-to-Many)
    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }
    // Controller-specific logic (e.g. sending emails) should be implemented in AppointmentController,
    // not inside the model. Keep models focused on data and relationships.
}
