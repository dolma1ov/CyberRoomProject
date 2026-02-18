<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\Computer;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class StatisticsService
{
    public function getDailyStats(string $date = null): array
    {
        $targetDate = $date ? Carbon::parse($date) : Carbon::today();
        
        $bookings = Booking::whereDate('start_time', $targetDate)
            ->where('status', '!=', 'cancelled')
            ->get();

        $hourlyData = [];
        for ($hour = 10; $hour <= 23; $hour++) {
            $hourlyData[$hour] = [
                'hour' => sprintf('%02d:00', $hour),
                'bookings' => 0,
                'revenue' => 0,
            ];
        }

        foreach ($bookings as $booking) {
            $hour = $booking->start_time->hour;
            if (isset($hourlyData[$hour])) {
                $hourlyData[$hour]['bookings']++;
                $hourlyData[$hour]['revenue'] += (float) $booking->total_price;
            }
        }

        return [
            'date' => $targetDate->format('Y-m-d'),
            'total_bookings' => $bookings->count(),
            'total_revenue' => $bookings->sum('total_price'),
            'hourly_data' => array_values($hourlyData),
        ];
    }

    public function getWeeklyStats(): array
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();

        $bookings = Booking::whereBetween('start_time', [$startOfWeek, $endOfWeek])
            ->where('status', '!=', 'cancelled')
            ->get()
            ->groupBy(function ($booking) {
                return $booking->start_time->format('Y-m-d');
            });

        $dailyData = [];
        for ($i = 0; $i < 7; $i++) {
            $date = $startOfWeek->copy()->addDays($i);
            $dateKey = $date->format('Y-m-d');
            
            $dayBookings = $bookings->get($dateKey, collect());
            
            $dailyData[] = [
                'date' => $dateKey,
                'day' => $date->locale('ru')->dayName,
                'bookings' => $dayBookings->count(),
                'revenue' => $dayBookings->sum('total_price'),
            ];
        }

        return [
            'period' => 'week',
            'start_date' => $startOfWeek->format('Y-m-d'),
            'end_date' => $endOfWeek->format('Y-m-d'),
            'total_bookings' => $bookings->flatten()->count(),
            'total_revenue' => $bookings->flatten()->sum('total_price'),
            'daily_data' => $dailyData,
        ];
    }

    public function getMonthlyStats(): array
    {
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        $bookings = Booking::whereBetween('start_time', [$startOfMonth, $endOfMonth])
            ->where('status', '!=', 'cancelled')
            ->get()
            ->groupBy(function ($booking) {
                return $booking->start_time->format('Y-m-d');
            });

        $dailyData = [];
        $currentDate = $startOfMonth->copy();
        
        while ($currentDate->lte($endOfMonth)) {
            $dateKey = $currentDate->format('Y-m-d');
            $dayBookings = $bookings->get($dateKey, collect());
            
            $dailyData[] = [
                'date' => $dateKey,
                'day' => $currentDate->day,
                'bookings' => $dayBookings->count(),
                'revenue' => $dayBookings->sum('total_price'),
            ];
            
            $currentDate->addDay();
        }

        return [
            'period' => 'month',
            'month' => $startOfMonth->format('Y-m'),
            'month_name' => $startOfMonth->locale('ru')->monthName,
            'total_bookings' => $bookings->flatten()->count(),
            'total_revenue' => $bookings->flatten()->sum('total_price'),
            'daily_data' => $dailyData,
        ];
    }

    public function getComputerStats(): array
    {
        return Booking::select('computer_id', DB::raw('COUNT(*) as bookings_count'), DB::raw('SUM(total_price) as total_revenue'))
            ->where('status', '!=', 'cancelled')
            ->with('computer:id,name')
            ->groupBy('computer_id')
            ->get()
            ->map(function ($stat) {
                return [
                    'computer_id' => $stat->computer_id,
                    'computer_name' => $stat->computer->name,
                    'bookings' => $stat->bookings_count,
                    'revenue' => (float) $stat->total_revenue,
                ];
            })
            ->toArray();
    }

    // НОВЫЕ МЕТОДЫ ДЛЯ TELEGRAM

    public function getTodayStats(): array
    {
        $today = Carbon::today();
        
        $bookings = Booking::whereDate('start_time', $today)
            ->where('status', '!=', 'cancelled')
            ->get();

        return [
            'date' => $today->format('Y-m-d'),
            'total_bookings' => $bookings->count(),
            'total_revenue' => (float) $bookings->sum('total_price'),
            'average_booking' => (float) $bookings->avg('total_price'),
            'completed' => $bookings->where('status', 'completed')->count(),
            'active' => $bookings->where('status', 'confirmed')->count(),
        ];
    }

    public function getWeekStats(): array
    {
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();

        $bookings = Booking::whereBetween('start_time', [$startOfWeek, $endOfWeek])
            ->where('status', '!=', 'cancelled')
            ->get();

        return [
            'period' => 'week',
            'start_date' => $startOfWeek->format('Y-m-d'),
            'end_date' => $endOfWeek->format('Y-m-d'),
            'total_bookings' => $bookings->count(),
            'total_revenue' => (float) $bookings->sum('total_price'),
            'average_daily' => (float) ($bookings->sum('total_price') / 7),
        ];
    }

    public function getMonthStats(): array
    {
        $startOfMonth = Carbon::now()->startOfMonth();
        $endOfMonth = Carbon::now()->endOfMonth();

        $bookings = Booking::whereBetween('start_time', [$startOfMonth, $endOfMonth])
            ->where('status', '!=', 'cancelled')
            ->get();

        return [
            'period' => 'month',
            'month' => $startOfMonth->format('Y-m'),
            'total_bookings' => $bookings->count(),
            'total_revenue' => (float) $bookings->sum('total_price'),
            'average_daily' => (float) ($bookings->sum('total_price') / $startOfMonth->daysInMonth),
        ];
    }

    public function getActiveUsers(): array
    {
        $activeBookings = Booking::where('status', 'confirmed')
            ->where('start_time', '<=', now())
            ->where('end_time', '>=', now())
            ->with('user', 'computer')
            ->get();

        return [
            'count' => $activeBookings->count(),
            'users' => $activeBookings->map(function ($booking) {
                return [
                    'name' => $booking->user->name,
                    'computer' => $booking->computer->name,
                    'start_time' => $booking->start_time->format('H:i'),
                    'end_time' => $booking->end_time->format('H:i'),
                ];
            })->toArray(),
        ];
    }

    public function getLoadPercentage(): array
    {
        $totalComputers = Computer::count();
        
        $occupiedComputers = Booking::where('status', 'confirmed')
            ->where('start_time', '<=', now())
            ->where('end_time', '>=', now())
            ->distinct('computer_id')
            ->count('computer_id');

        $percentage = $totalComputers > 0 
            ? round(($occupiedComputers / $totalComputers) * 100, 2) 
            : 0;

        return [
            'total_computers' => $totalComputers,
            'occupied' => $occupiedComputers,
            'available' => $totalComputers - $occupiedComputers,
            'load_percentage' => $percentage,
        ];
    }
}