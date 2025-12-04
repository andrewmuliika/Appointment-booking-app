<?php

namespace App\Http\Controllers;

use App\Models\Schedule;
use App\Models\Doctor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ScheduleController extends Controller
{
    /**
     * Get schedule for a specific doctor
     * GET /schedules/doctor/{doctorId}
     */
    public function getDoctorSchedule($doctorId)
    {
        $schedule = Schedule::where('doctor_id', $doctorId)
                           ->where('is_available', true)
                           ->orderBy('day_of_week')
                           ->orderBy('start_time')
                           ->get();

        return response()->json([
            'success' => true,
            'data' => $schedule
        ]);
    }

    /**
     * Set doctor availability (doctor or admin only)
     * POST /schedules
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'doctor_id' => 'required|exists:doctors,id',
            'day_of_week' => 'required|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'is_available' => 'boolean'
        ]);

        // Check for schedule conflicts
        $conflict = Schedule::where('doctor_id', $validated['doctor_id'])
                           ->where('day_of_week', $validated['day_of_week'])
                           ->where(function($query) use ($validated) {
                               $query->whereBetween('start_time', [$validated['start_time'], $validated['end_time']])
                                     ->orWhereBetween('end_time', [$validated['start_time'], $validated['end_time']])
                                     ->orWhere(function($q) use ($validated) {
                                         $q->where('start_time', '<=', $validated['start_time'])
                                           ->where('end_time', '>=', $validated['end_time']);
                                     });
                           })
                           ->first();

        if ($conflict) {
            return response()->json([
                'success' => false,
                'message' => 'Schedule conflict detected! Doctor already has schedule during this time.'
            ], 422);
        }

        $schedule = Schedule::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Schedule added successfully!',
            'data' => $schedule
        ], 201);
    }

    /**
     * Update schedule (doctor or admin only)
     * PUT /schedules/{id}
     */
    public function update(Request $request, $id)
    {
        $schedule = Schedule::findOrFail($id);

        $validated = $request->validate([
            'day_of_week' => 'sometimes|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'start_time' => 'sometimes|date_format:H:i',
            'end_time' => 'sometimes|date_format:H:i|after:start_time',
            'is_available' => 'sometimes|boolean'
        ]);

        $schedule->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Schedule updated successfully!',
            'data' => $schedule
        ]);
    }

    /**
     * Delete schedule (doctor or admin only)
     * DELETE /schedules/{id}
     */
    public function destroy($id)
    {
        $schedule = Schedule::findOrFail($id);
        $schedule->delete();

        return response()->json([
            'success' => true,
            'message' => 'Schedule deleted successfully!'
        ]);
    }

    /**
     * Bulk update doctor schedule for the week
     * POST /schedules/bulk
     */
    public function bulkUpdate(Request $request)
    {
        $validated = $request->validate([
            'doctor_id' => 'required|exists:doctors,id',
            'schedules' => 'required|array',
            'schedules.*.day_of_week' => 'required|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'schedules.*.start_time' => 'required|date_format:H:i',
            'schedules.*.end_time' => 'required|date_format:H:i|after:schedules.*.start_time',
            'schedules.*.is_available' => 'boolean'
        ]);

        DB::beginTransaction();

        try {
            // Delete existing schedules for this doctor
            Schedule::where('doctor_id', $validated['doctor_id'])->delete();

            // Create new schedules
            foreach ($validated['schedules'] as $scheduleData) {
                Schedule::create(array_merge($scheduleData, ['doctor_id' => $validated['doctor_id']]));
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Weekly schedule updated successfully!'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Failed to update schedule: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get available doctors for a specific day and time
     * GET /schedules/available-doctors?day=monday&time=14:00
     */
    public function getAvailableDoctors(Request $request)
    {
        $validated = $request->validate([
            'day' => 'required|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'time' => 'required|date_format:H:i'
        ]);

        $availableDoctors = Doctor::whereHas('schedules', function($query) use ($validated) {
            $query->where('day_of_week', $validated['day'])
                  ->where('start_time', '<=', $validated['time'])
                  ->where('end_time', '>', $validated['time'])
                  ->where('is_available', true);
        })
        ->with(['user', 'schedules'])
        ->where('is_active', true)
        ->get();

        return response()->json([
            'success' => true,
            'data' => $availableDoctors
        ]);
    }

    /**
     * Block specific time slot (mark as unavailable)
     * POST /schedules/{id}/block
     */
    public function blockTimeSlot($id)
    {
        $schedule = Schedule::findOrFail($id);
        $schedule->update(['is_available' => false]);

        return response()->json([
            'success' => true,
            'message' => 'Time slot blocked successfully!',
            'data' => $schedule
        ]);
    }

    /**
     * Unblock specific time slot (mark as available)
     * POST /schedules/{id}/unblock
     */
    public function unblockTimeSlot($id)
    {
        $schedule = Schedule::findOrFail($id);
        $schedule->update(['is_available' => true]);

        return response()->json([
            'success' => true,
            'message' => 'Time slot unblocked successfully!',
            'data' => $schedule
        ]);
    }
}
