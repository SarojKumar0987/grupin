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
            if (Schema::hasColumn('enquiry', 'number_of_employee')) {
                $table->dropColumn('number_of_employee');
            }
        });

        Schema::table('enquiry', function (Blueprint $table) {
            // Re-add required columns as NOT NULL
            $table->string('number_of_employee');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('enquiry', function (Blueprint $table) {
            // Drop new columns
            $table->dropColumn([
                'org_name',
                'full_name',
                'number_of_employee',
                'insurance_type',
                'phone',
                'email'
            ]);

            // Restore old ones
            $table->string('name')->nullable();
            $table->string('pincode')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
        });
    }
};
