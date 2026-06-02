<?php

namespace App\Mail;

use App\Models\Devis;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Email envoyé à GSD lors d'une nouvelle demande de devis.
 */
class DevisReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Devis $devis) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '[GSD] Nouvelle demande de devis — ' . $this->devis->service,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.devis-received',
        );
    }
}
