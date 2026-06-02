<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactConfirmation;
use App\Mail\ContactReceived;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:100'],
            'email'   => ['required', 'email', 'max:150'],
            'subject' => ['required', 'string', 'max:200'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $contact = Contact::create($validated);

        // Envoi des emails — non bloquant
        try {
            Mail::to(config('mail.admin_address'))->send(new ContactReceived($contact));
            Mail::to($contact->email)->send(new ContactConfirmation($contact));
        } catch (\Throwable $e) {
            \Log::error('Erreur envoi email contact : ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Votre message a bien été envoyé. Nous vous répondrons sous 24h.',
        ], 201);
    }
}
