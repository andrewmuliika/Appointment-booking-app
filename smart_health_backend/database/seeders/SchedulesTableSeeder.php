<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class SchedulesTableSeeder extends Seeder
{
    public function run()
    {
        $now = Carbon::now();

        // Clear existing schedules
        DB::table('schedules')->delete();

        // Get all doctors
        $doctors = DB::table('doctors')->get();

        if ($doctors->isEmpty()) {
            $this->command->error('No doctors found! Please run DoctorsTableSeeder first.');
            return;
        }

        $schedules = [];

        foreach ($doctors as $doctor) {
            /** @var object $doctor */
            // Each doctor works Monday to Friday with different shifts
            $days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

            foreach ($days as $day) {
                // Different shift patterns for variety
                $shiftType = rand(1, 3);

                switch ($shiftType) {
                    case 1: // Morning shift
                        $startTime = '08:00:00';
                        $endTime = '16:00:00';
                        break;
                    case 2: // Standard shift
                        $startTime = '09:00:00';
                        $endTime = '17:00:00';
                        break;
                    case 3: // Late shift
                        $startTime = '10:00:00';
                        $endTime = '18:00:00';
                        break;
                }

                $schedules[] = [
                    'doctor_id' => $doctor->id,
                    'day_of_week' => $day,
                    'start_time' => $startTime,
                    'end_time' => $endTime,
                    'is_available' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];
            }
        }

        DB::table('schedules')->insert($schedules);

        $this->command->info('✅ Successfully seeded schedules table:');
        $this->command->info("   - Created schedules for " . count($doctors) . " doctors");
        $this->command->info("   - Total schedule entries: " . count($schedules));
        $this->command->info("   - Each doctor has 5-day weekly schedule (Mon-Fri)");
    }
}
