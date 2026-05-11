<?php

namespace App\Mail;

use App\Models\Event;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class EventNotification extends Mailable
{
    use Queueable, SerializesModels;

    public $event;
    public $action;
    public $user;

    /**
     * Create a new message instance.
     */
    public function __construct(Event $event, string $action, User $user = null)
    {
        $this->event = $event;
        $this->action = $action;
        $this->user = $user;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $subject = match($this->action) {
            'created' => 'New Event Created: ' . $this->event->name,
            'updated' => 'Event Updated: ' . $this->event->name,
            'participant_registered' => 'New Participant Registered for: ' . $this->event->name,
            'status_updated' => 'Event Status Updated: ' . $this->event->name,
            default => 'Event Notification: ' . $this->event->name
        };

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.event-notification',
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
