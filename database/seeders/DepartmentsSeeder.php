<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;


class DepartmentsSeeder extends Seeder
{
    public function run()
    {
        $departments = [
            [
                'name' => 'Management',
                'code' => 'MGMT',
                'description' => 'Management Manufacturing Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Seasoning Sauce Production',
                'code' => 'SAUCE',
                'description' => 'Seasoning Sauce Production Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Seasoning Oil Production',
                'code' => 'OIL',
                'description' => 'Seasoning Oil Production Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Quality Control',
                'code' => 'QC',
                'description' => 'Quality Control Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Human Resources',
                'code' => 'HR',
                'description' => 'Human Resources Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Purchasing',
                'code' => 'PUR',
                'description' => 'Purchasing Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Production Planning and Inventory Control',
                'code' => 'PPIC',
                'description' => 'Production Planning and Inventory Control Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Accounting',
                'code' => 'ACC',
                'description' => 'Accounting Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Hygiene and Sanitation',
                'code' => 'HYG',
                'description' => 'Hygiene and Sanitation Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Technical',
                'code' => 'TECH',
                'description' => 'Technical Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Warehouse',
                'code' => 'WH',
                'description' => 'Warehouse Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Halal Assurance',
                'code' => 'HA',
                'description' => 'Halal Assurance Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Food Safety Management System',
                'code' => 'FSMS',
                'description' => 'Food Safety Management System Department',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('departments')->insert($departments);
    }
}
