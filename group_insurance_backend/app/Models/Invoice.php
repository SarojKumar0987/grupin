<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    use HasFactory;

    protected $table = 'invoices';
    protected $primaryKey = 'invoice_number';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'org_id',
        'invoice_number',
        'invoice_date',
        'amount',
        'status',
        'pdf_file',
    ];

    public function organization()
    {
        return $this->belongsTo(Organization::class, 'org_id');
    }
}

