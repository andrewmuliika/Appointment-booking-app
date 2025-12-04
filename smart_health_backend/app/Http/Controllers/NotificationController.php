<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class NotificationController extends Controller
{
    /**
     * Send appointment confirmation email
     * POST /notifications/confirm-appointment
     */
    public function sendAppointmentConfirmation(Request $request)
    {
        // Validate the request
        $request->validate([
            'appointment_id' => 'required|exists:appointments,id'
        ]);

        // Get the appointment with relationships
        $appointment = Appointment::with(['patient', 'doctor.user', 'service'])
                                ->findOrFail($request->appointment_id);

        // Prepare email data
        $emailData = [
            'patient_name' => $appointment->patient->name,
            'doctor_name' => $appointment->doctor->user->name,
            'service_name' => $appointment->service->name,
            'appointment_date' => $appointment->appointment_date,
            'appointment_time' => $appointment->appointment_time,
        ];

        try {
            // Send the email
            Mail::send('emails.appointment-confirmation', $emailData, function($message) use ($appointment) {
                $message->to($appointment->patient->email)
                        ->subject('Appointment Confirmation - Health Clinic');
            });

            return response()->json([
                'success' => true,
                'message' => 'Confirmation email sent successfully!',
                'data' => [
                    'appointment_id' => $appointment->id,
                    'patient_email' => $appointment->patient->email
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send email: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Send appointment reminder email
     * POST /notifications/send-reminder
     */
    public function sendAppointmentReminder(Request $request)
    {
        $request->validate([
            'appointment_id' => 'required|exists:appointments,id'
        ]);

        $appointment = Appointment::with(['patient', 'doctor.user', 'service'])
                                ->findOrFail($request->appointment_id);

        $emailData = [
            'patient_name' => $appointment->patient->name,
            'doctor_name' => $appointment->doctor->user->name,
            'appointment_date' => $appointment->appointment_date,
            'appointment_time' => $appointment->appointment_time,
        ];

        try {
            Mail::send('emails.appointment-reminder', $emailData, function($message) use ($appointment) {
                $message->to($appointment->patient->email)
                        ->subject('Appointment Reminder - Health Clinic');
            });

            return response()->json([
                'success' => true,
                'message' => 'Reminder email sent successfully!'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send reminder: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Send appointment cancellation email
     * POST /notifications/cancel-appointment
     */
    public function sendAppointmentCancellation(Request $request)
    {
        $request->validate([
            'appointment_id' => 'required|exists:appointments,id',
            'cancellation_reason' => 'required|string'
        ]);

        $appointment = Appointment::with(['patient', 'doctor.user', 'service'])
                                ->findOrFail($request->appointment_id);

        $emailData = [
            'patient_name' => $appointment->patient->name,
            'doctor_name' => $appointment->doctor->user->name,
            'appointment_date' => $appointment->appointment_date,
            'appointment_time' => $appointment->appointment_time,
            'cancellation_reason' => $request->cancellation_reason
        ];

        try {
            Mail::send('emails.appointment-cancellation', $emailData, function($message) use ($appointment) {
                $message->to($appointment->patient->email)
                        ->subject('Appointment Cancelled - Health Clinic');
            });

            return response()->json([
                'success' => true,
                'message' => 'Cancellation email sent successfully!'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send cancellation email: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Test email system
     * GET /notifications/test-email
     */
    public function testEmail()
    {
        try {
            // Test data
            $testData = [
                'patient_name' => 'Test Patient',
                'doctor_name' => 'Dr. Test Doctor',
                'service_name' => 'General Checkup',
                'appointment_date' => '2024-01-25',
                'appointment_time' => '10:00 AM'
            ];

            // Send test email
            Mail::send('emails.appointment-confirmation', $testData, function($message) {
                $message->to('test@example.com')
                        ->subject('TEST - Email System Working');
            });

            return response()->json([
                'success' => true,
                'message' => 'Test email sent successfully! Check storage/logs/laravel.log',
                'note' => 'Emails are logged to file for testing (MAIL_MAILER=log)'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Test failed: ' . $e->getMessage()
            ], 500);
        }
    }
}
