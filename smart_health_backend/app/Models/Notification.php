<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{


    protected $fillable = [
        'user_id', 'appointment_id', 'message', 'type', 'is_sent'
    ];

    // 🔗 RELATIONSHIPS

    // A notification belongs to one user (Many-to-One)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // A notification belongs to one appointment (Many-to-One)
    public function appointment()
    {
        return $this->belongsTo(Appointment::class);
    }
}
