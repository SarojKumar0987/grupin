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
        Schema::table('organizations', function (Blueprint $table) {
            // relationship_manager_id foreign key to users table
            $table->unsignedBigInteger('relationship_manager_id')->nullable()->after('id');
            $table->foreign('relationship_manager_id')->references('id')->on('users')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('organizations', function (Blueprint $table) {
            $table->dropForeign(['relationship_manager_id']);
            $table->dropColumn('relationship_manager_id');
        });
    }
};
