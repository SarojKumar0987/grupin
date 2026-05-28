<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Organization extends Model
{
    use HasFactory;

    protected $table = 'organizations';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'name',
        'logo_url',
        'qr_code_url',
        'status',
        'address_line1',
        'address_line2',
        'org_code',
        'city',
        'state',
        'pincode',
        'country',
        'contact_person_name',
        'contact_person_email',
        'contact_person_phone',
        'relationship_manager_id',
    ];

    /**
     * Relationships
     */

    // One organization has many users
    public function users()
    {
        return $this->hasMany(User::class, 'org_id');
    }
    public function relationshipManager()
    {
        return $this->belongsTo(User::class, 'relationship_manager_id');
    }

    // Example: later you will add policies, members, invoices, etc.
    // public function policies()
    // {
    //     return $this->hasMany(Policy::class, 'org_id');
    // }
}
