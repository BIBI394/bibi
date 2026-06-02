<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\DevisConfirmation;
use App\Mail\DevisReceived;
use App\Models\Devis;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class DevisController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:100'],
            'email'       => ['required', 'email', 'max:150'],
            'phone'       => ['nullable', 'string', 'max:30'],
            'company'     => ['nullable', 'string', 'max:150'],
            'service'     => ['required', 'string', 'in:design-graphique,web-design,marketing,print,multimedia,mobile'],
            'budget'      => ['nullable', 'string', 'in:moins-100k,100k-500k,500k-1m,plus-1m'],
            'description' => ['required', 'string', 'max:3000'],
        ]);

        $devis = Devis::create($validated);

        // Envoi des emails — non bloquant
        try {
            Mail::to(config('mail.admin_address'))->send(new DevisReceived($devis));
            Mail::to($devis->email)->send(new DevisConfirmation($devis));
        } catch (\Throwable $e) {
            \Log::error('Erreur envoi email devis : ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Votre demande de devis a bien été reçue. Vous recevrez votre devis sous 24h.',
        ], 201);
    }
}
