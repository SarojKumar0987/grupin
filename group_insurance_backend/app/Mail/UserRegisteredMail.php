<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Contracts\Queue\ShouldQueue;

class UserRegisteredMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public $user;

    public function __construct(User $user)
    {
        $this->user = $user;
    }

    public function build()
    {
        $htmlMessage = "
            <h2>Welcome, {$this->user->name} 🎉</h2>
            <p>Thank you for registering with us.</p>
            <p>Your account has been successfully created with the email <strong>{$this->user->email}</strong>.</p>
            <p>
                <a href='" . config('app.url') . "'
                   style='display:inline-block;padding:10px 20px;background:#007bff;color:#fff;text-decoration:none;border-radius:5px;'>
                   Go to Website
                </a>
            </p>
            <p>Thanks,<br>" . config('app.name') . "</p>
        ";

        return $this->subject('Welcome to Our Platform')
                    ->html($htmlMessage);
    }
}
