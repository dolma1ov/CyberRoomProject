<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Carbon\Carbon;

class BookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'computer_id' => 'required|exists:computers,id',
            'start_time' => 'required|date|after:now',
            'end_time' => 'required|date|after:start_time',
            'notes' => 'nullable|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'computer_id.required' => 'Выберите компьютер',
            'computer_id.exists' => 'Компьютер не найден',
            'start_time.required' => 'Укажите время начала',
            'start_time.after' => 'Время начала должно быть в будущем',
            'end_time.required' => 'Укажите время окончания',
            'end_time.after' => 'Время окончания должно быть после начала',
        ];
    }
}