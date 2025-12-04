<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Schedule extends Model
{


    protected $fillable = [
        'doctor_id', 'day_of_week', 'start_time', 'end_time', 'is_available'
    ];

    // 🔗 RELATIONSHIPS

    // A schedule belongs to one doctor (Many-to-One)
    public function doctor()
    {
        return $this->belongsTo(Doctor::class);
    }
}
