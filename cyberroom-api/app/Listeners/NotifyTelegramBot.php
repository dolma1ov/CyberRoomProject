<?php

namespace App\Listeners;

use App\Events\BookingCreated;
use App\Events\BookingCancelled;
use App\Events\HighLoadDetected;
use App\Events\SupportTicketCreated;
use App\Services\TelegramNotificationService;

class NotifyTelegramBot
{
    public function __construct(
        private TelegramNotificationService $telegramService
    ) {
    }

    public function handleBookingCreated(BookingCreated $event): void
    {
        $this->telegramService->notifyBookingCreated($event->booking);
    }

    public function handleBookingCancelled(BookingCancelled $event): void
    {
        $this->telegramService->notifyBookingCancelled($event->booking);
    }

    public function handleHighLoad(HighLoadDetected $event): void
    {
        $this->telegramService->notifyHighLoad(
            $event->loadPercentage,
            $event->occupiedComputers,
            $event->totalComputers
        );
    }

    public function handleSupportTicket(SupportTicketCreated $event): void
    {
        $this->telegramService->notifySupportTicketCreated($event->ticket);
    }
}