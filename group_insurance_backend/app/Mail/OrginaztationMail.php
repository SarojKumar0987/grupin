<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use App\Models\Organization;

class OrginaztationMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $organization;

    /**
     * Create a new message instance.
     */
    public function __construct(Organization $organization)
    {
        $this->organization = $organization;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Organization Registered: ' . $this->organization->name,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            htmlString: "
                <h2>🎉 A new organization has been registered!</h2>

                <p><strong>Organization Name:</strong> {$this->organization->name}</p>
                <p><strong>Status:</strong> " . ucfirst($this->organization->status) . "</p>
                <p><strong>City:</strong> {$this->organization->city}, {$this->organization->state}</p>
                <p><strong>Country:</strong> {$this->organization->country}</p>

                <h3>Contact Person</h3>
                <p><strong>Name:</strong> {$this->organization->contact_person_name}</p>
                <p><strong>Email:</strong> {$this->organization->contact_person_email}</p>
                <p><strong>Phone:</strong> {$this->organization->contact_person_phone}</p>

                <hr>
                <p>Thank you,<br> Your App Team</p>
            "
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
