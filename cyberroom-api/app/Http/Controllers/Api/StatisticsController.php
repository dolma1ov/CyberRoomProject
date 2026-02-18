<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\StatisticsService;
use Illuminate\Http\Request;

class StatisticsController extends Controller
{
    protected $statisticsService;

    public function __construct(StatisticsService $statisticsService)
    {
        $this->middleware('auth:sanctum');
        $this->middleware('admin');
        $this->statisticsService = $statisticsService;
    }

    public function daily(Request $request)
    {
        $request->validate([
            'date' => 'nullable|date',
        ]);

        $stats = $this->statisticsService->getDailyStats($request->date);

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }

    public function weekly()
    {
        $stats = $this->statisticsService->getWeeklyStats();

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }

    public function monthly()
    {
        $stats = $this->statisticsService->getMonthlyStats();

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }

    public function computers()
    {
        $stats = $this->statisticsService->getComputerStats();

        return response()->json([
            'success' => true,
            'data' => $stats
        ]);
    }
}