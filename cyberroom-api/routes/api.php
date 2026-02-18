<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ComputerController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\StatisticsController;
use App\Http\Controllers\Api\SupportTicketController;
use App\Http\Controllers\Api\TelegramStatisticsController;

Route::prefix('v1')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/computers', [ComputerController::class, 'index']);
    Route::get('/computers/{id}', [ComputerController::class, 'show']);
    Route::get('/computers/{id}/available-slots', [ComputerController::class, 'availableSlots']);
});

Route::prefix('v1')->middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    Route::post('/bookings/{id}/cancel', [BookingController::class, 'cancel']);

    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/profile/password', [AuthController::class, 'updatePassword']);

    Route::prefix('statistics')->middleware('admin')->group(function () {
        Route::get('/daily', [StatisticsController::class, 'daily']);
        Route::get('/weekly', [StatisticsController::class, 'weekly']);
        Route::get('/monthly', [StatisticsController::class, 'monthly']);
        Route::get('/computers', [StatisticsController::class, 'computers']);
    });
});
Route::prefix('v1/telegram')->middleware('telegram.bot.auth')->group(function () {
    Route::get('/statistics/today', [TelegramStatisticsController::class, 'today']);
    Route::get('/statistics/week', [TelegramStatisticsController::class, 'week']);
    Route::get('/statistics/month', [TelegramStatisticsController::class, 'month']);
    Route::get('/statistics/active-users', [TelegramStatisticsController::class, 'activeUsers']);
    Route::get('/statistics/load', [TelegramStatisticsController::class, 'load']);
    Route::get('/support-tickets', [SupportTicketController::class, 'index']);
    Route::get('/support-tickets/{id}', [SupportTicketController::class, 'show']);
    Route::put('/support-tickets/{id}', [SupportTicketController::class, 'update']);
});
Route::post('v1/telegram/support-tickets', [SupportTicketController::class, 'store']);