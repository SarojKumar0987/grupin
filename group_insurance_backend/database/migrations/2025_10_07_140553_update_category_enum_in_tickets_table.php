<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Change ENUM definition to add 'endorsement'
        DB::statement("ALTER TABLE tickets MODIFY category ENUM('policy', 'ecard', 'general', 'endorsement') NOT NULL");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Rollback to old ENUM definition (without endorsement)
        DB::statement("ALTER TABLE tickets MODIFY category ENUM('policy', 'ecard', 'general') NOT NULL");
    }
};
