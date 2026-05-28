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
        Schema::create('organizations', function (Blueprint $table) {
            $table->bigIncrements('id');

            $table->string('name', 255);
            $table->string('logo_url', 500)->nullable();
            $table->string('qr_code_url', 500)->nullable();
            $table->enum('status', ['active', 'inactive'])->default('active');

            $table->string('address_line1', 255);
            $table->string('address_line2', 255)->nullable();
            $table->string('city', 100);
            $table->string('state', 100);
            $table->string('pincode', 20);
            $table->string('country', 100);

            $table->string('contact_person_name', 150);
            $table->string('contact_person_email', 150);
            $table->string('contact_person_phone', 20);

            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('organizations');
    }
};
