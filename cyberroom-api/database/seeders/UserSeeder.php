<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // admin
        User::create([
            'name' => 'Admin CyberRoom',
            'email' => 'dolma1ov@cyber.com',
            'password' => Hash::make('zxczxczxc'),
            'role' => 'admin',
            'phone' => '+7 (999) 123-45-67',
        ]);

        // user
        User::create([
            'name' => 'Иван Петров',
            'email' => 'ivan@example.com',
            'password' => Hash::make('password'),
            'role' => 'user',
            'phone' => '+7 (999) 111-11-11',
        ]);
    }
}