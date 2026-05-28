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
        Schema::create('users', function (Blueprint $table) {
            $table->bigIncrements('id'); // User ID (PK)

            $table->string('name', 150); // Full name
            $table->string('email', 150)->unique(); // Email
            $table->string('phone', 20)->unique(); // Phone

            $table->enum('role', ['super_admin', 'org_admin', 'employee', 'support']); // Role

            $table->unsignedBigInteger('org_id')->nullable(); // Linked organization
            $table->foreign('org_id')->references('id')->on('organizations')->onDelete('set null');

            $table->string('password', 255)->nullable(); // Password
            $table->string('otp')->nullable();
            $table->timestamp('otp_expires_at')->nullable();
            $table->boolean('is_verified')->default(false);

            $table->timestamp('created_at')->useCurrent(); // Created
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate(); // Updated
        });
      Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }
};
