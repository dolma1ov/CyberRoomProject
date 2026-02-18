<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\User;
use App\Models\Computer;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class BookingSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('role', 'user')->get();
        $computers = Computer::all();

        // генерация бронирований за каждый месяц
        for ($i = 30; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            
            // рандом бронирований
            $bookingsCount = rand(0, 5);
            
            for ($j = 0; $j < $bookingsCount; $j++) {
                $user = $users->random();
                $computer = $computers->random();
                
                $startHour = rand(10, 20);
                $duration = rand(1, 4);
                
                $startTime = $date->copy()->setHour($startHour)->setMinute(0);
                $endTime = $startTime->copy()->addHours($duration);
                
                // та же проверка состыковки бронирований
                if (!Booking::hasConflict($computer->id, $startTime, $endTime)) {
                    $totalPrice = $duration * $computer->price_per_hour;
                    
                    Booking::create([
                        'user_id' => $user->id,
                        'computer_id' => $computer->id,
                        'start_time' => $startTime,
                        'end_time' => $endTime,
                        'total_price' => $totalPrice,
                        'status' => $i > 0 ? 'completed' : ['pending', 'confirmed'][rand(0, 1)],
                    ]);
                }
            }
        }
    }
}