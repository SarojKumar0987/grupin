<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Dependent extends Model
{
    use HasFactory;

    protected $fillable = [
        'member_id',
        'policy_id',
        'name',
        'member_number',
        'relation',
        'dob',
        'member_number',
        'gender',
        'coverage_details',
        'status',
    ];

    protected $casts = [
        'coverage_details' => 'array',
        'dob' => 'date',
    ];

    /**
     * Relationship: Dependent belongs to a Member
     */
    public function member()
    {
        return $this->belongsTo(Member::class);
    }
}
