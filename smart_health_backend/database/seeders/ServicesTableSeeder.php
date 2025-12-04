<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ServicesTableSeeder extends Seeder
{
    public function run()
    {
        $now = Carbon::now();

        // Clear existing services
        DB::table('services')->delete();

        $services = [
            // General Services
            ['General Consultation', 'Basic health checkup and medical consultation', 30, 75.00],
            ['Comprehensive Health Checkup', 'Full body examination and health assessment', 60, 150.00],
            ['Follow-up Visit', 'Routine follow-up appointment', 20, 50.00],
            ['Vaccination', 'Routine immunization and vaccines', 15, 45.00],
            ['Blood Test', 'Basic blood work and analysis', 25, 80.00],

            // Cardiology Services
            ['Cardiac Consultation', 'Heart and cardiovascular system evaluation', 45, 200.00],
            ['ECG Test', 'Electrocardiogram test', 30, 120.00],
            ['Cardiac Stress Test', 'Heart performance under physical stress', 60, 300.00],

            // Dermatology Services
            ['Skin Consultation', 'Skin condition diagnosis and treatment', 30, 150.00],
            ['Skin Biopsy', 'Skin tissue sample analysis', 45, 250.00],
            ['Acne Treatment', 'Acne assessment and treatment plan', 30, 180.00],

            // Pediatrics Services
            ['Child Wellness Check', 'Comprehensive child health assessment', 40, 120.00],
            ['Vaccination Schedule', 'Childhood immunization planning', 30, 100.00],
            ['Growth Monitoring', 'Child growth and development tracking', 30, 110.00],

            // Orthopedics Services
            ['Bone & Joint Consultation', 'Musculoskeletal system evaluation', 45, 180.00],
            ['Sports Injury Assessment', 'Sports-related injury diagnosis', 40, 200.00],
            ['Physical Therapy Session', 'Rehabilitation and mobility treatment', 60, 150.00],

            // Neurology Services
            ['Neurological Consultation', 'Brain and nervous system evaluation', 60, 220.00],
            ['Migraine Assessment', 'Headache and migraine diagnosis', 45, 190.00],
            ['Nerve Conduction Study', 'Nerve function testing', 90, 350.00],
        ];

        foreach ($services as $service) {
            DB::table('services')->insert([
                'name' => $service[0],
                'description' => $service[1],
                'duration_minutes' => $service[2],
                'price' => $service[3],
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $this->command->info('✅ Successfully seeded services table with 20 medical services');
        $this->command->info('   - General Services: 5 services');
        $this->command->info('   - Cardiology Services: 3 services');
        $this->command->info('   - Dermatology Services: 3 services');
        $this->command->info('   - Pediatrics Services: 3 services');
        $this->command->info('   - Orthopedics Services: 3 services');
        $this->command->info('   - Neurology Services: 3 services');
    }
}
