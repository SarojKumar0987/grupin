<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'Krishna',
            'email' => 'krishna.dobhal@antworksmoney.com',
            'phone' => '8896925131',
            'role' => 'super_admin',
            'org_id' => null,
            'password' => Hash::make('Krishna@123'), // Default password
        ]);
    }
}
