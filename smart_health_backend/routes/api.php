<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\ContactController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Auth/User routes
Route::post('/register', [UserController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');

Route::get('/users', [UserController::class, 'index']);
Route::get('/users/{id}', [UserController::class, 'show']);
Route::put('/users/{id}', [UserController::class, 'update']);
Route::delete('/users/{id}', [UserController::class, 'destroy']);

// Doctor routes
Route::get('/doctors', [DoctorController::class, 'index']);
Route::get('/doctors/{id}', [DoctorController::class, 'show']);
Route::get('/doctors/{id}/schedule', [DoctorController::class, 'getSchedule']);
Route::get('/doctors/{id}/appointments', [DoctorController::class, 'getAppointments']);
Route::get('/doctors/{id}/availability', [DoctorController::class, 'getAvailability']);
Route::get('/doctors/specialization/{specialization}', [DoctorController::class, 'getBySpecialization']);
Route::put('/doctors/{id}', [DoctorController::class, 'update']);

// Service routes
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{id}', [ServiceController::class, 'show']);
Route::get('/services/filter/duration', [ServiceController::class, 'filterByDuration']);
Route::post('/services', [ServiceController::class, 'store']);
Route::put('/services/{id}', [ServiceController::class, 'update']);
Route::delete('/services/{id}', [ServiceController::class, 'destroy']);

// Schedule routes
Route::get('/schedules/doctor/{doctorId}', [ScheduleController::class, 'getDoctorSchedule']);
Route::get('/schedules/available-doctors', [ScheduleController::class, 'getAvailableDoctors']);
Route::post('/schedules', [ScheduleController::class, 'store']);
Route::post('/schedules/bulk', [ScheduleController::class, 'bulkUpdate']);
Route::put('/schedules/{id}', [ScheduleController::class, 'update']);
Route::delete('/schedules/{id}', [ScheduleController::class, 'destroy']);
Route::post('/schedules/{id}/block', [ScheduleController::class, 'blockTimeSlot']);
Route::post('/schedules/{id}/unblock', [ScheduleController::class, 'unblockTimeSlot']);
// In routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/patients/{id}/appointments', [AppointmentController::class, 'getPatientAppointments']);
    Route::post('/appointments', [AppointmentController::class, 'store']);
    Route::delete('/appointments/{id}', [AppointmentController::class, 'destroy']);});
// Notification routes
Route::get('/email/confirm/{appointmentId}', [NotificationController::class, 'sendAppointmentConfirmation']);
Route::get('/email/reminder/{appointmentId}', [NotificationController::class, 'sendAppointmentReminder']);
Route::get('/email/test', [NotificationController::class, 'testEmail']);

// Contact routes
Route::post('/contact', [ContactController::class, 'store']);
