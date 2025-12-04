<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DoctorsTableSeeder extends Seeder
{
    public function run()
    {
        $now = Carbon::now();

        // Clear existing doctors data
        DB::table('doctors')->delete();

        // Get all users with doctor role
        $doctorUsers = DB::table('users')
            ->where('role', 'doctor')
            ->get();

        if ($doctorUsers->isEmpty()) {
            $this->command->error('No doctor users found! Please run UsersTableSeeder first.');
            return;
        }

        // Define specializations and their consultation fees
        $specializations = [
            'Cardiology' => ['fee' => 200.00, 'description' => 'Heart and cardiovascular specialist'],
            'Dermatology' => ['fee' => 150.00, 'description' => 'Skin and hair specialist'],
            'Pediatrics' => ['fee' => 120.00, 'description' => 'Child healthcare specialist'],
            'Orthopedics' => ['fee' => 180.00, 'description' => 'Bone and joint specialist'],
            'Neurology' => ['fee' => 220.00, 'description' => 'Brain and nervous system specialist'],
            'General Medicine' => ['fee' => 100.00, 'description' => 'General healthcare practitioner'],
        ];

        $specializationKeys = array_keys($specializations);
        $doctorData = [];

        $i = 0;
        foreach ($doctorUsers as $user) {
            // Ensure $user is treated as an object for static analysis
            /** @var object $user */
            $user = (object) $user;

            // Cycle through specializations
            $specialization = $specializationKeys[$i % count($specializationKeys)];

            $doctorData[] = [
                'user_id' => $user->id,
                'specialization' => $specialization,
                'license_number' => 'DOC-' . strtoupper(substr($specialization, 0, 3)) . '-' . str_pad($i + 1, 3, '0', STR_PAD_LEFT),
                'consultation_fee' => $specializations[$specialization]['fee'],
                'is_active' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ];
            $i++;
        }

        // Insert doctors data
        DB::table('doctors')->insert($doctorData);

        $this->command->info('Successfully seeded doctors table:');
        $this->command->info('- ' . count($doctorData) . ' doctors created');
        $this->command->info('- Specializations: ' . implode(', ', $specializationKeys));

        // Show summary by specialization
        $summary = [];
        foreach ($doctorData as $doctor) {
            $spec = $doctor['specialization'];
            $summary[$spec] = ($summary[$spec] ?? 0) + 1;
        }

        foreach ($summary as $spec => $count) {
            $this->command->info("  - {$spec}: {$count} doctors");
        }
    }
}
