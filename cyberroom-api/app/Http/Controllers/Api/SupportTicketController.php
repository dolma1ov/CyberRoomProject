<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SupportTicket;
use App\Events\SupportTicketCreated;
use Illuminate\Http\Request;

class SupportTicketController extends Controller
{
    public function __construct()
    {
        $this->middleware('telegram.bot.auth')->except(['store']);
        $this->middleware('auth:sanctum')->only(['index', 'show', 'update', 'destroy']);
    }

    public function index(Request $request)
    {
        $query = SupportTicket::with(['user', 'assignedAdmin'])
            ->orderBy('created_at', 'desc');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('telegram_chat_id')) {
            $query->where('telegram_chat_id', $request->telegram_chat_id);
        }

        $tickets = $query->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $tickets,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'telegram_chat_id' => 'required|string',
            'telegram_username' => 'nullable|string',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
            'priority' => 'nullable|in:low,medium,high',
        ]);

        $ticket = SupportTicket::create([
            'telegram_chat_id' => $validated['telegram_chat_id'],
            'telegram_username' => $validated['telegram_username'] ?? null,
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'priority' => $validated['priority'] ?? 'medium',
            'status' => 'new',
        ]);

        event(new SupportTicketCreated($ticket));

        return response()->json([
            'success' => true,
            'message' => 'Тикет создан успешно',
            'data' => $ticket,
        ], 201);
    }

    public function show($id)
    {
        $ticket = SupportTicket::with(['user', 'assignedAdmin'])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $ticket,
        ]);
    }

    public function update(Request $request, $id)
    {
        $ticket = SupportTicket::findOrFail($id);

        $validated = $request->validate([
            'status' => 'nullable|in:new,in_progress,closed',
            'priority' => 'nullable|in:low,medium,high',
            'admin_reply' => 'nullable|string',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        if (isset($validated['admin_reply'])) {
            $ticket->reply(
                $validated['admin_reply'],
                $request->user()->id ?? $validated['assigned_to']
            );
        } else {
            $ticket->update($validated);
        }

        return response()->json([
            'success' => true,
            'message' => 'Тикет обновлен',
            'data' => $ticket->fresh(),
        ]);
    }

    public function destroy($id)
    {
        $ticket = SupportTicket::findOrFail($id);
        $ticket->delete();

        return response()->json([
            'success' => true,
            'message' => 'Тикет удален',
        ]);
    }
}