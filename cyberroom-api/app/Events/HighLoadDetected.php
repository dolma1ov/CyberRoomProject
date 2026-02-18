<?php

namespace App\Events;

use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class HighLoadDetected
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public float $loadPercentage,
        public int $occupiedComputers,
        public int $totalComputers
    ) {
    }
}