<?php

namespace Database\Seeders;

use App\Models\BoardingHouse;
use App\Models\Room;
use Illuminate\Database\Seeder;

class BoardingHouseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create Kost A with 14 rooms
        $kostA = BoardingHouse::create([
            'name' => 'Kost A',
            'address' => 'Jl. Merdeka No. 123, Jakarta',
            'description' => 'Boarding house with complete facilities and strategic location.',
        ]);

        // Generate 14 rooms for Kost A
        for ($i = 1; $i <= 14; $i++) {
            Room::create([
                'boarding_house_id' => $kostA->id,
                'code' => 'A' . str_pad((string) $i, 2, '0', STR_PAD_LEFT),
                'price_monthly' => random_int(800000, 1500000), // 800k - 1.5M IDR
                'status' => 'available',
            ]);
        }

        // Create Kost B with 9 rooms
        $kostB = BoardingHouse::create([
            'name' => 'Kost B',
            'address' => 'Jl. Sudirman No. 456, Jakarta',
            'description' => 'Modern boarding house with air conditioning and WiFi in all rooms.',
        ]);

        // Generate 9 rooms for Kost B
        for ($i = 1; $i <= 9; $i++) {
            Room::create([
                'boarding_house_id' => $kostB->id,
                'code' => 'B' . str_pad((string) $i, 2, '0', STR_PAD_LEFT),
                'price_monthly' => random_int(900000, 1800000), // 900k - 1.8M IDR
                'status' => 'available',
            ]);
        }
    }
}