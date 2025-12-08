<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ContactController extends Controller
{
    /**
     * Store a new contact message.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        // Sanitize inputs
        $payload = [
            'name' => trim(strip_tags($validated['name'])),
            'email' => trim(filter_var($validated['email'], FILTER_SANITIZE_EMAIL)),
            'subject' => trim(strip_tags($validated['subject'])),
            'message' => trim(strip_tags($validated['message'])),
        ];

        try {
            ContactMessage::create($payload);
            return response()->json([
                'success' => true,
                'message' => 'Message received',
            ]);
        } catch (\Throwable $e) {
            // Log and return a graceful fallback without exposing internals
            Log::error('Contact message failed', [
                'error' => $e->getMessage(),
                'trace_id' => Str::uuid()->toString(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Could not process message at this time',
            ], 500);
        }
    }
}

