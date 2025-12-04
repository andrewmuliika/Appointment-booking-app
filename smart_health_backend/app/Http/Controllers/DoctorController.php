<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use App\Models\Schedule;
use Illuminate\Http\Request;

class DoctorController extends Controller
{
    // GET /api/doctors
    public function index()
    {
        $doctors = Doctor::with(['user', 'schedules'])
                        ->where('is_active', true)
                        ->get();

        // Ensure user fallback
        $doctors->map(function ($doc) {
            if (!$doc->user) {
                $doc->user = (object)[
                    'name' => 'Unknown',
                    'avatar' => '/images/doctor1.jpg'
                ];
            }
            return $doc;
        });

        return response()->json([
            'success' => true,
            'data' => $doctors
        ]);
    }

    // GET /api/doctors/{id}
    public function show($id)
    {
        $doctor = Doctor::with(['user', 'schedules'])
                        ->where('id', (int)$id)
                        ->first();

        if (!$doctor) {
            return response()->json([
                'success' => false,
                'message' => 'Doctor not found'
            ], 404);
        }

        if (!$doctor->user) {
            $doctor->user = (object)[
                'name' => 'Unknown',
                'avatar' => '/images/doctor1.jpg'
            ];
        }

        return response()->json([
            'success' => true,
            'data' => $doctor
        ]);
    }

    // GET /api/doctors/{id}/schedule
    public function getSchedule($id)
    {
        $schedule = Schedule::where('doctor_id', (int)$id)
                           ->where('is_available', true)
                           ->get();

        return response()->json([
            'success' => true,
            'data' => $schedule
        ]);
    }

    // GET /api/doctors/{id}/availability?date=YYYY-MM-DD
    public function getAvailability($id, Request $request)
    {
        $request->validate([
            'date' => 'required|date'
        ]);

        $date = $request->date;
        $dayOfWeek = strtolower(date('l', strtotime($date)));

        $schedule = Schedule::where('doctor_id', (int)$id)
                           ->where('day_of_week', $dayOfWeek)
                           ->where('is_available', true)
                           ->first();

        if (!$schedule) {
            return response()->json([
                'success' => true,
                'data' => [],
                'message' => 'Doctor not available on this day'
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'doctor_id' => (int)$id,
                'date' => $date,
                'schedule' => $schedule
            ]
        ]);
    }

    // GET /api/doctors/specialization/{specialization}
    public function getBySpecialization($specialization)
    {
        $doctors = Doctor::with(['user', 'schedules'])
                        ->where('specialization', 'like', "%$specialization%")
                        ->where('is_active', true)
                        ->get();

        // Ensure user fallback
        $doctors->map(function ($doc) {
            if (!$doc->user) {
                $doc->user = (object)[
                    'name' => 'Unknown',
                    'avatar' => '/images/doctor1.jpg'
                ];
            }
            return $doc;
        });

        return response()->json([
            'success' => true,
            'data' => $doctors
        ]);
    }

    // PUT /api/doctors/{id}
    public function update(Request $request, $id)
    {
        $doctor = Doctor::where('id', (int)$id)->first();

        if (!$doctor) {
            return response()->json([
                'success' => false,
                'message' => 'Doctor not found'
            ], 404);
        }

        $validated = $request->validate([
            'specialization' => 'sometimes|string',
            'consultation_fee' => 'sometimes|numeric',
            'is_active' => 'sometimes|boolean'
        ]);

        $doctor->update($validated);

        // Fallback for user
        if (!$doctor->user) {
            $doctor->user = (object)[
                'name' => 'Unknown',
                'avatar' => '/images/doctor1.jpg'
            ];
        }

        return response()->json([
            'success' => true,
            'message' => 'Doctor profile updated successfully!',
            'data' => $doctor->load('user')
        ]);
    }
}
