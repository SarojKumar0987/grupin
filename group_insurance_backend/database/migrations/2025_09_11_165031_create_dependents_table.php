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
        Schema::create('dependents', function (Blueprint $table) {
            $table->bigIncrements('id'); // Dependent ID (PK)
            $table->unsignedBigInteger('member_id'); // FK to members.id
            $table->string('name', 150); // Dependent name
            $table->enum('relation', ['spouse', 'child', 'parent', 'other']); // Relation
            $table->date('dob'); // Date of Birth
            $table->enum('gender', ['male', 'female', 'other']); // Gender
            $table->json('coverage_details')->nullable(); // Coverage info
            $table->enum('status', ['active', 'inactive'])->default('active'); // Coverage status
            $table->timestamps(); // created_at & updated_at

            // Foreign key constraint
            $table->foreign('member_id')
                  ->references('id')
                  ->on('members')
                  ->onDelete('cascade'); // Delete dependents if member is deleted
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dependents');
    }
};
