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
        Schema::table('policies', function (Blueprint $table) {
            // Step 1: Rename the old column temporarily (optional backup)
            $table->renameColumn('document_url', 'old_document_url');

            // Step 2: Add new JSON column
            $table->json('document_urls')->nullable()->after('type');

            // Note: You can later migrate old data into this JSON column if needed.
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('policies', function (Blueprint $table) {
            // Drop the new JSON column
            $table->dropColumn('document_urls');

            // Rename the backup column back to original
            $table->renameColumn('old_document_url', 'document_url');
        });
    }
};
