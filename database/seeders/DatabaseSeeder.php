<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Pemilik (Owner)
        User::create([
            'name' => 'M. Emil Akbar',
            'email' => 'admin@sipuma.com',
            'password' => Hash::make('rahasia'), // Passwordnya: rahasia
            'role' => 'PEMILIK',
        ]);

        // 2. Akun Pekerja 1
        User::create([
            'name' => 'Nazlan Fahrizal',
            'email' => 'nazlan@sipuma.com',
            'password' => Hash::make('rahasia'), // Passwordnya: rahasia
            'role' => 'PEKERJA',
        ]);

        // 3. Akun Pekerja 2
        User::create([
            'name' => 'Wildan Fahrezy Wibisono',
            'email' => 'wildan@sipuma.com',
            'password' => Hash::make('rahasia'), // Passwordnya: rahasia
            'role' => 'PEKERJA',
        ]);
    }
}
