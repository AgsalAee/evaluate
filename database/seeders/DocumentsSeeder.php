<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;


class DocumentsSeeder extends Seeder
{
    public function run()
    {
        $documents = [
            [
                'remarks_number' => 'QC-001-2024',
                'title' => 'Quality Control Procedures',
                'department_id' => 1,
                'type' => 'Procedure',
                'description' => 'Standard operating procedures for quality control processes',
                'file_path' => 'documents/qc_procedures.pdf',
                'created_by' => 1,
                'version' => 1,
                'status' => 'approved',
                'created_at' => now()->subDays(30),
                'updated_at' => now()->subDays(25),
            ],
            [
                'remarks_number' => 'PROD-002-2024',
                'title' => 'Production Line Safety Guidelines',
                'department_id' => 2,
                'type' => 'Guideline',
                'description' => 'Safety protocols and guidelines for production line operations',
                'file_path' => 'documents/production_safety.pdf',
                'created_by' => 2,
                'version' => 2,
                'status' => 'approved',
                'created_at' => now()->subDays(20),
                'updated_at' => now()->subDays(15),
            ],
            [
                'remarks_number' => 'ENG-003-2024',
                'title' => 'Equipment Maintenance Manual',
                'department_id' => 3,
                'type' => 'Manual',
                'description' => 'Comprehensive manual for equipment maintenance procedures',
                'file_path' => 'documents/maintenance_manual.pdf',
                'created_by' => 1,
                'version' => 1,
                'status' => 'draft',
                'created_at' => now()->subDays(10),
                'updated_at' => now()->subDays(5),
            ],
        ];

        DB::table('documents')->insert($documents);
    }
}
