<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('enquiry', function (Blueprint $table) {
            $table->enum('status', ['new', 'pending', 'hold', 'rejected', 'in_process'])
                  ->default('new')
                  ->after('email'); // Add after pincode column
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('enquiry', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
};
