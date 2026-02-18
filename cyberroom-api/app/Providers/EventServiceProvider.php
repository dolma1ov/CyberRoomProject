<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Events\BookingCreated;
use App\Events\BookingCancelled;
use App\Events\HighLoadDetected;
use App\Events\SupportTicketCreated;
use App\Listeners\NotifyTelegramBot;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        BookingCreated::class => [
            [NotifyTelegramBot::class, 'handleBookingCreated'],
        ],
        BookingCancelled::class => [
            [NotifyTelegramBot::class, 'handleBookingCancelled'],
        ],
        HighLoadDetected::class => [
            [NotifyTelegramBot::class, 'handleHighLoad'],
        ],
        SupportTicketCreated::class => [
            [NotifyTelegramBot::class, 'handleSupportTicket'],
        ],
    ];
}