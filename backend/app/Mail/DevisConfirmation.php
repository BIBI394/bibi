<?php

namespace App\Mail;

use App\Models\Devis;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Email de confirmation envoyé au client après sa demande de devis.
 */
class DevisConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Devis $devis) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Votre demande de devis a bien été reçue — GSD',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.devis-confirmation',
        );
    }
}
