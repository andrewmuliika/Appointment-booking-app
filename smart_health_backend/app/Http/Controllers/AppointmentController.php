<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AppointmentController extends Controller
{
    /**
     * Display all appointments (Admin/Doctor view)
     */
    public function index()
    {
        $appointments = Appointment::with(['patient', 'doctor'])->get();

        return response()->json([
            'success' => true,
            'data' => $appointments
        ]);
    }

    /**
     * Store a new appointment
     */
    public function store(Request $request)
    {
        $user = $request->user(); // logged-in patient

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'You must be logged in to book an appointment.'
            ], 401);
        }

        // Validate input (no need to allow patient_id from frontend)
        $validated = $request->validate([
            'patient_name' => 'required|string|max:255',
            'patient_email' => 'required|email',
            'patient_phone' => 'required|string|max:20',
            'doctor_id' => 'required|exists:users,id', // doctor must exist
            'appointment_date' => 'required|date',
            'appointment_time' => 'required|string',
            'reason' => 'nullable|string',
            'status' => 'required|string|in:pending,confirmed,cancelled'
        ]);

        // Force patient_id to logged-in user
        $validated['patient_id'] = $user->id;

        // Create appointment
        $appointment = Appointment::create($validated);

        // Log booking info
        Log::info('📧 Appointment Booked', [
            'to' => $validated['patient_email'],
            'patient_name' => $validated['patient_name'],
            'doctor_id' => $validated['doctor_id'],
            'appointment_date' => $validated['appointment_date'],
            'appointment_time' => $validated['appointment_time'],
            'reason' => $validated['reason'] ?? 'Not specified',
            'appointment_id' => $appointment->id,
        ]);

        // Load doctor relationship to ensure correct doctor info is returned
        $appointment->load('doctor');

        return response()->json([
            'success' => true,
            'message' => 'Appointment booked successfully!',
            'data' => $appointment
        ], 201);
    }

    /**
     * Get appointments for the logged-in patient
     */
    public function getPatientAppointments(Request $request, $id)
    {
        $user = $request->user();

        if (!$user || $user->id != $id) {
            return response()->json([
                'success' => false,
                'data' => [],
                'message' => 'Unauthorized access'
            ], 401);
        }

        $appointments = Appointment::with(['doctor'])
            ->where('patient_id', $user->id)
            ->orderBy('appointment_date', 'desc')
            ->get();

        // Debug: Log appointment data to see what's being returned
        foreach ($appointments as $appt) {
            Log::info('Appointment Debug', [
                'appointment_id' => $appt->id,
                'doctor_id' => $appt->doctor_id,
                'doctor_loaded' => $appt->doctor ? 'yes' : 'no',
                'doctor_name' => $appt->doctor ? $appt->doctor->name : 'null',
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => $appointments,
            'debug' => [
                'searched_id' => $user->id,
                'total_found' => $appointments->count(),
                'appointments' => $appointments->map(function($appt) {
                    return [
                        'id' => $appt->id,
                        'doctor_id' => $appt->doctor_id,
                        'doctor_name' => $appt->doctor ? $appt->doctor->name : null,
                        'doctor_loaded' => $appt->doctor ? true : false,
                    ];
                })
            ]
        ]);
    }

    /**
     * Cancel an appointment
     */
    public function destroy($id)
    {
        $appointment = Appointment::findOrFail($id);

        Log::info('🚫 Appointment Cancelled', [
            'patient_email' => $appointment->patient_email,
            'patient_name' => $appointment->patient_name,
            'appointment_id' => $appointment->id
        ]);

        $appointment->delete();

        return response()->json([
            'success' => true,
            'message' => 'Appointment cancelled successfully!'
        ]);
    }
}
