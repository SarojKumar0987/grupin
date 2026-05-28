<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    protected $fillable = [
        'org_name',
        'phone',
        'email',
        'full_name',
        'number_of_employee',
        'insurance_type',
    ];
    protected $table = 'enquiry';
}
