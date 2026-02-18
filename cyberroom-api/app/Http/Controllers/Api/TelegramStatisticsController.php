<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\StatisticsService;

class TelegramStatisticsController extends Controller
{
    public function __construct(
        private StatisticsService $statisticsService
    ) {
        $this->middleware('telegram.bot.auth');
    }

    public function today()
    {
        $stats = $this->statisticsService->getTodayStats();

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    public function week()
    {
        $stats = $this->statisticsService->getWeekStats();

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    public function month()
    {
        $stats = $this->statisticsService->getMonthStats();

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    public function activeUsers()
    {
        $stats = $this->statisticsService->getActiveUsers();

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }

    public function load()
    {
        $stats = $this->statisticsService->getLoadPercentage();

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }
}