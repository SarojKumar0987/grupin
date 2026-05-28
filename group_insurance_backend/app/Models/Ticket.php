<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'user_id',
        'org_id',
        'subject',
        'description',
        'category',
        'status',
        'priority',
        'sla_due_at',
    ];

    /**
     * Relationships
     */

    // Ticket belongs to a user (raised by)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Ticket belongs to an organization
    public function organization()
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }
    public function replies()
{
    return $this->hasMany(TicketReply::class);
}

}
