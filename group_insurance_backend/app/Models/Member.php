<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // ⬅️ instead of Model
use Tymon\JWTAuth\Contracts\JWTSubject;

class Member extends Authenticatable implements JWTSubject
{
    use HasFactory;

    protected $table = 'members';

    protected $fillable = [
        'org_id',
        'user_id',
        'policy_id',
        'employee_code',
        'dob',
        'member_number',
        'ecard_url',
        'coverage_details',
        'status',
    ];

    protected $casts = [
        'coverage_details' => 'array',
    ];

    // Relationships
    public function organization()
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function policy()
    {
        return $this->belongsTo(Policy::class, 'policy_id');
    }

    public function dependents()
{
    return $this->hasMany(Dependent::class);
}

    public function getJWTIdentifier()
    {
        return $this->getKey(); // usually the user id
    }

    public function getJWTCustomClaims()
    {
        return [
             'guard' => 'member',
        ]; // you can add extra claims if needed
    }

}
