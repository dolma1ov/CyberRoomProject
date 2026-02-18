<?php

namespace Database\Seeders;

use App\Models\Computer;
use Illuminate\Database\Seeder;

class ComputerSeeder extends Seeder
{
    public function run(): void
    {
        $computers = [
            [
                'name' => 'Gaming PC #1',
                'description' => 'Мощный игровой компьютер для AAA-игр',
                'price_per_hour' => 250.00,
                'status' => 'available',
                'specifications' => [
                    'cpu' => 'Intel Core i9-13900K',
                    'gpu' => 'NVIDIA RTX 4080',
                    'ram' => '32GB DDR5',
                    'storage' => '2TB NVMe SSD',
                    'monitor' => '27" 240Hz',
                ],
            ],
            [
                'name' => 'Gaming PC #2',
                'description' => 'Продвинутый игровой компьютер',
                'price_per_hour' => 200.00,
                'status' => 'available',
                'specifications' => [
                    'cpu' => 'AMD Ryzen 9 7900X',
                    'gpu' => 'NVIDIA RTX 4070 Ti',
                    'ram' => '32GB DDR5',
                    'storage' => '1TB NVMe SSD',
                    'monitor' => '27" 165Hz',
                ],
            ],
            [
                'name' => 'Gaming PC #3',
                'description' => 'Оптимальный игровой компьютер',
                'price_per_hour' => 150.00,
                'status' => 'available',
                'specifications' => [
                    'cpu' => 'Intel Core i7-13700K',
                    'gpu' => 'NVIDIA RTX 4060 Ti',
                    'ram' => '16GB DDR4',
                    'storage' => '1TB SSD',
                    'monitor' => '24" 144Hz',
                ],
            ],
            [
                'name' => 'Gaming PC #4',
                'description' => 'Игровой компьютер начального уровня',
                'price_per_hour' => 100.00,
                'status' => 'available',
                'specifications' => [
                    'cpu' => 'AMD Ryzen 5 5600X',
                    'gpu' => 'NVIDIA GTX 1660 Super',
                    'ram' => '16GB DDR4',
                    'storage' => '512GB SSD',
                    'monitor' => '24" 75Hz',
                ],
            ],
            [
                'name' => 'VIP Gaming PC #1',
                'description' => 'Премиум игровой компьютер',
                'price_per_hour' => 350.00,
                'status' => 'available',
                'specifications' => [
                    'cpu' => 'Intel Core i9-14900K',
                    'gpu' => 'NVIDIA RTX 4090',
                    'ram' => '64GB DDR5',
                    'storage' => '4TB NVMe SSD',
                    'monitor' => '32" 4K 144Hz',
                ],
            ],
        ];

        foreach ($computers as $computer) {
            Computer::create($computer);
        }
    }
}