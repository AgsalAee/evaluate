<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RevisionsSeeder extends Seeder
{
    public function run()
    {
        $revisions = [
            [
                'document_id' => 2,
                'revision_type' => 'major',
                'description_of_changes' => 'Updated safety protocols based on new regulations',
                'new_file_path' => 'revisions/production_safety_v2.pdf',
                'user_id' => 2,
                'created_at' => now()->subDays(15),
                'updated_at' => now()->subDays(15),
            ],
            [
                'document_id' => 1,
                'revision_type' => 'minor',
                'description_of_changes' => 'Corrected typos and formatting issues',
                'new_file_path' => 'revisions/qc_procedures_v1_1.pdf',
                'user_id' => 1,
                'created_at' => now()->subDays(25),
                'updated_at' => now()->subDays(25),
            ],
        ];

        DB::table('revisions')->insert($revisions);
    }
}
