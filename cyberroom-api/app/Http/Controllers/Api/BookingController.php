<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BookingRequest;
use App\Models\Booking;
use App\Services\BookingService;
use App\Services\StatisticsService;
use App\Events\BookingCreated;
use App\Events\BookingCancelled;
use App\Events\HighLoadDetected;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    protected $bookingService;
    protected $statisticsService;

    public function __construct(
        BookingService $bookingService,
        StatisticsService $statisticsService
    ) {
        $this->bookingService = $bookingService;
        $this->statisticsService = $statisticsService;
    }

    public function index(Request $request)
    {
        $query = Booking::with(['user', 'computer']);
        if (!$request->user()->isAdmin()) {
            $query->where('user_id', $request->user()->id);
        }

        $bookings = $query->orderBy('start_time', 'desc')->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $bookings
        ]);
    }

    public function store(BookingRequest $request)
    {
        try {
            $booking = $this->bookingService->createBooking(
                $request->validated(),
                $request->user()->id
            );

            event(new BookingCreated($booking));
            $loadStats = $this->statisticsService->getLoadPercentage();
            if ($loadStats['load_percentage'] > 90) {
                event(new HighLoadDetected(
                    $loadStats['load_percentage'],
                    $loadStats['occupied'],
                    $loadStats['total_computers']
                ));
            }

            return response()->json([
                'success' => true,
                'message' => 'Бронирование успешно создано',
                'data' => $booking->load(['user', 'computer'])
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 400);
        }
    }

    public function show(Request $request, $id)
    {
        $booking = Booking::with(['user', 'computer'])->findOrFail($id);

        if (!$request->user()->isAdmin() && $booking->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Доступ запрещен'
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $booking
        ]);
    }

    public function cancel(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);

        if (!$request->user()->isAdmin() && $booking->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Доступ запрещен'
            ], 403);
        }

        if ($booking->status === 'cancelled') {
            return response()->json([
                'success' => false,
                'message' => 'Бронирование уже отменено'
            ], 400);
        }

        if ($booking->status === 'completed') {
            return response()->json([
                'success' => false,
                'message' => 'Невозможно отменить завершенное бронирование'
            ], 400);
        }

        $booking->update(['status' => 'cancelled']);

        event(new BookingCancelled($booking));

        return response()->json([
            'success' => true,
            'message' => 'Бронирование отменено',
            'data' => $booking
        ]);
    }
}