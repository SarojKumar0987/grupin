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
            // Drop only if columns exist
            if (Schema::hasColumn('enquiry', 'name')) {
                $table->dropColumn('name');
            }
            if (Schema::hasColumn('enquiry', 'pincode')) {
                $table->dropColumn('pincode');
            }
            if (Schema::hasColumn('enquiry', 'phone')) {
                $table->dropColumn('phone');
            }
            if (Schema::hasColumn('enquiry', 'email')) {
                $table->dropColumn('email');
            }
        });

        Schema::table('enquiry', function (Blueprint $table) {
            // Re-add required columns as NOT NULL
            $table->string('phone');
            $table->string('email');
            $table->string('org_name');
            $table->string('full_name');
            $table->integer('number_of_employee');
            $table->string('insurance_type');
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
