<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'id' => 2,
            'firstName' => 'Paul',
            'lastName' => 'Nodjom',
            'phone' => '691031106',
            'sexe' => 'Masculin',
            'matricule' => 'DGB',
            'email' => 'paulnodjom@hotmail.com',
            'password' => bcrypt('12345678'),
        ]);
    }
}
