<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\Computer;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class BookingService
{
    public function createBooking(array $data, int $userId): Booking
    {
        return DB::transaction(function () use ($data, $userId) {
            $computer = Computer::findOrFail($data['computer_id']);
            
            if (!$computer->isAvailable()) {
                throw new \Exception('Компьютер недоступен для бронирования');
            }

            $startTime = Carbon::parse($data['start_time']);
            $endTime = Carbon::parse($data['end_time']);
            
            if (Booking::hasConflict($computer->id, $startTime, $endTime)) {
                throw new \Exception('На выбранное время уже есть бронирование');
            }

            $hours = $startTime->diffInHours($endTime, true);
            $totalPrice = round($hours * $computer->price_per_hour, 2);

            $booking = Booking::create([
                'user_id' => $userId,
                'computer_id' => $computer->id,
                'start_time' => $startTime,
                'end_time' => $endTime,
                'total_price' => $totalPrice,
                'status' => 'confirmed',
                'notes' => $data['notes'] ?? null,
            ]);

            return $booking;
        });
    }

    public function getAvailableSlots(int $computerId, string $date): array
    {
        $selectedDate = Carbon::parse($date);
        $openingHour = 10;
        $closingHour = 23;
        
        $bookings = Booking::where('computer_id', $computerId)
            ->whereDate('start_time', $selectedDate)
            ->where('status', '!=', 'cancelled')
            ->orderBy('start_time')
            ->get();

        $availableSlots = [];
        
        for ($hour = $openingHour; $hour < $closingHour; $hour++) {
            $slotStart = $selectedDate->copy()->setHour($hour)->setMinute(0);
            $slotEnd = $slotStart->copy()->addHour();
            
            $isAvailable = true;
            
            foreach ($bookings as $booking) {
                if ($slotStart->lt($booking->end_time) && $slotEnd->gt($booking->start_time)) {
                    $isAvailable = false;
                    break;
                }
            }
            
            if ($isAvailable && $slotStart->isFuture()) {
                $availableSlots[] = [
                    'start' => $slotStart->format('H:i'),
                    'end' => $slotEnd->format('H:i'),
                    'timestamp' => $slotStart->toISOString(),
                ];
            }
        }
        
        return $availableSlots;
    }
}