<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Policy extends Model
{
    use HasFactory;

    protected $table = 'policies';

    /**
     * Mass assignable attributes.
     */
    protected $fillable = [
        'org_id',
        'type',
        'name',
        'document_urls',
        'start_date',
        'end_date',
        'status',
    ];
     protected $casts = [
        'document_urls'=>'array'
     ];



    public function organization()
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }
}
