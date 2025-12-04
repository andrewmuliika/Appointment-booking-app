<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UsersTableSeeder extends Seeder
{
    public function run()
    {
        $now = Carbon::now();

        // Clear existing data
        DB::table('doctors')->delete();
        DB::table('users')->delete();

        $users = [];
        $doctorsData = [];

        // 1. Create Admins (2)
        $admins = [
            [
                'name' => 'System Administrator',
                'email' => 'admin@healthclinic.com',
                'password' => Hash::make('AdminPass123!'),
                'phone' => '+256-700-123456',
                'role' => 'admin',
            ],
            [
                'name' => 'Clinic Manager',
                'email' => 'manager@healthclinic.com',
                'password' => Hash::make('ManagerPass123!'),
                'phone' => '+256-701-234567',
                'role' => 'admin',
            ],
        ];

        // 2. Create Receptionists (2)
        $receptionists = [
            [
                'name' => 'Sarah Johnson',
                'email' => 'sarah.johnson@healthclinic.com',
                'password' => Hash::make('ReceptionPass123!'),
                'phone' => '+256-702-345678',
                'role' => 'receptionist',
            ],
            [
                'name' => 'Michael Chen',
                'email' => 'michael.chen@healthclinic.com',
                'password' => Hash::make('ReceptionPass123!'),
                'phone' => '+256-703-456789',
                'role' => 'receptionist',
            ],
        ];

        // 3. Create Doctors (20) - Based on names with email format
        $doctorSpecializations = [
            'General Medicine', 'Cardiology', 'Pediatrics', 'Dermatology',
            'Orthopedics', 'Neurology', 'Gynecology', 'Psychiatry',
            'Oncology', 'Endocrinology', 'Gastroenterology', 'Urology',
            'Rheumatology', 'Pulmonology', 'Nephrology', 'Hematology',
            'Infectious Disease', 'Emergency Medicine', 'Family Medicine', 'Sports Medicine'
        ];

        $doctorNames = [
            'David Okello', 'Grace Nakato', 'James Mugisha', 'Patience Auma',
            'Robert Ssemakula', 'Catherine Nalwanga', 'Daniel Kato', 'Martha Nabukeera',
            'Paul Wasswa', 'Susan Namugerwa', 'Mark Lukwago', 'Alice Nansubuga',
            'Peter Kiggundu', 'Dorothy Nalubega', 'Steven Kibuuka', 'Rebecca Nabbosa',
            'Andrew Ssebunya', 'Joyce Nalule', 'Thomas Kyeyune', 'Esther Nabbumba'
        ];

        $doctors = [];
        foreach ($doctorNames as $index => $doctorName) {
            $email = strtolower(str_replace(' ', '.', $doctorName)) . '@healthclinic.com';
            $doctors[] = [
                'name' => 'Dr. ' . $doctorName,
                'email' => $email,
                'password' => Hash::make('DoctorPass123!'),
                'phone' => '+256-70' . (1000 + $index),
                'role' => 'doctor',
            ];
        }

        // Combine all users
        $allUsers = array_merge($admins, $receptionists, $doctors);

        // Insert users and collect their IDs
        $userIds = [];
        foreach ($allUsers as $user) {
            $userId = DB::table('users')->insertGetId([
                'name' => $user['name'],
                'email' => $user['email'],
                'password' => $user['password'],
                'phone' => $user['phone'],
                'role' => $user['role'],
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            $userIds[] = [
                'id' => $userId,
                'role' => $user['role'],
                'name' => $user['name'],
                'email' => $user['email']
            ];
        }

        // Create doctor profiles for doctor users
        $consultationFees = [75.00, 100.00, 120.00, 150.00, 180.00, 200.00, 250.00, 300.00];
        $doctorCount = 0;

        foreach ($userIds as $user) {
            if ($user['role'] === 'doctor') {
                DB::table('doctors')->insert([
                    'user_id' => $user['id'],
                    'specialization' => $doctorSpecializations[$doctorCount],
                    'license_number' => 'DOC-' . str_pad($doctorCount + 1, 4, '0', STR_PAD_LEFT),
                    'consultation_fee' => $consultationFees[$doctorCount % count($consultationFees)],
                    'is_active' => 1,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
                $doctorCount++;
            }
        }

        $this->command->info('Successfully seeded:');
        $this->command->info('- 2 Admin users');
        $this->command->info('- 2 Receptionist users');
        $this->command->info('- 20 Doctor users with doctor profiles');
        $this->command->info('Total: 24 users created');
    }
}
