<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // extends Authenticatable for login
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens; // if you’re using Sanctum for API authentication
use Tymon\JWTAuth\Contracts\JWTSubject;
class User extends Authenticatable implements JWTSubject
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The table associated with the model.
     */
    protected $table = 'users';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'role',
        'org_id',
        'password',
        'otp',
        'otp_expires_at',
        'is_verified',
    ];

    /**
     * The attributes that should be hidden for arrays & API responses.
     */
    protected $hidden = [
        'password',
        'otp',
    ];

    /**
     * The attributes that should be cast to native types.
     */
    protected $casts = [
        'otp_expires_at' => 'datetime',
        'is_verified' => 'boolean',
    ];

    /**
     * Relationship: User belongs to an Organization
     */

      public function getJWTIdentifier()
    {
        return $this->getKey(); // usually the user id
    }

    public function getJWTCustomClaims()
    {
        return [
             'guard' => 'user',
        ]; // you can add extra claims if needed
    }
    public function organization()
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }
}
