<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Computer;
use App\Services\BookingService;
use Illuminate\Http\Request;

class ComputerController extends Controller
{
    protected $bookingService;

    public function __construct(BookingService $bookingService)
    {
        $this->bookingService = $bookingService;
    }

    public function index()
    {
        $computers = Computer::orderBy('price_per_hour')->get();

        return response()->json([
            'success' => true,
            'data' => $computers
        ]);
    }

    public function show($id)
    {
        $computer = Computer::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $computer
        ]);
    }

    public function availableSlots(Request $request, $id)
    {
        $request->validate([
            'date' => 'required|date|after_or_equal:today',
        ]);

        $computer = Computer::findOrFail($id);
        $slots = $this->bookingService->getAvailableSlots($id, $request->date);

        return response()->json([
            'success' => true,
            'data' => [
                'computer' => $computer,
                'date' => $request->date,
                'available_slots' => $slots,
            ]
        ]);
    }
}