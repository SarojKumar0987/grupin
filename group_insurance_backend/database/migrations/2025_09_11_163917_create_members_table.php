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
        Schema::create('members', function (Blueprint $table) {
            $table->bigIncrements('id'); // Member ID (PK)

            $table->unsignedBigInteger('org_id');   // Organization ID (FK)
            $table->unsignedBigInteger('user_id');  // Linked user ID (FK)
            $table->unsignedBigInteger('policy_id'); // Linked policy ID (FK)

            $table->string('employee_code', 50)->nullable(); // Employee ID
            $table->json('coverage_details')->nullable();    // Coverage info

            $table->enum('status', ['active', 'inactive'])->default('active'); // Member status

            $table->timestamps();

            // Foreign keys
            $table->foreign('org_id')
                ->references('id')
                ->on('organizations')
                ->onDelete('cascade');

            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade');

            $table->foreign('policy_id')
                ->references('id')
                ->on('policies')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('members');
    }
};
