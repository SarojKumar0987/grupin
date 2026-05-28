<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->id('invoice_id'); 
            $table->unsignedBigInteger('org_id');
            $table->string('invoice_number', 50)->unique();
            $table->date('invoice_date');
            $table->decimal('amount', 12, 2);
            $table->enum('status', ['Pending', 'Paid', 'Overdue'])->default('Pending');
            $table->string('pdf_file', 255);
            $table->timestamps();

            $table->foreign('org_id')->references('id')->on('organizations')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
