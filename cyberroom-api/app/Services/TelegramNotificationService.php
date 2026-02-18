<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class TelegramNotificationService
{
    private string $botWebhookUrl;

    public function __construct()
    {
        $this->botWebhookUrl = config('services.telegram.webhook_url');
    }

    public function sendNotification(string $type, array $data): bool
    {
        try {
            $response = Http::timeout(5)->post($this->botWebhookUrl . '/notify', [
                'type' => $type,
                'data' => $data,
                'timestamp' => now()->toIso8601String(),
            ]);

            return $response->successful();
        } catch (\Exception $e) {
            Log::error('Failed to send Telegram notification', [
                'type' => $type,
                'error' => $e->getMessage(),
            ]);
            return false;
        }
    }

    public function notifyBookingCreated($booking): bool
    {
        return $this->sendNotification('booking_created', [
            'id' => $booking->id,
            'computer' => $booking->computer->name,
            'user' => $booking->user->name,
            'start_time' => $booking->start_time->format('d.m.Y H:i'),
            'total_price' => $booking->total_price,
        ]);
    }

    public function notifyBookingCancelled($booking): bool
    {
        return $this->sendNotification('booking_cancelled', [
            'id' => $booking->id,
            'computer' => $booking->computer->name,
            'user' => $booking->user->name,
            'start_time' => $booking->start_time->format('d.m.Y H:i'),
        ]);
    }

    public function notifyHighLoad(float $loadPercentage, int $occupied, int $total): bool
    {
        return $this->sendNotification('high_load', [
            'load_percentage' => $loadPercentage,
            'occupied_computers' => $occupied,
            'total_computers' => $total,
        ]);
    }

    public function notifySupportTicketCreated($ticket): bool
    {
        return $this->sendNotification('support_ticket_created', [
            'id' => $ticket->id,
            'subject' => $ticket->subject,
            'message' => $ticket->message,
            'telegram_username' => $ticket->telegram_username,
            'priority' => $ticket->priority,
        ]);
    }
}