<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        $this->call([
            DepartmentsSeeder::class,
            UsersSeeder::class,
            DocumentsSeeder::class,
            RevisionsSeeder::class,
        ]);
    }
}
