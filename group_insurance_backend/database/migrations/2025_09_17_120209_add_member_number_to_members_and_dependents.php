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
        Schema::table('members', function (Blueprint $table) {
            $table->string('dob')->nullable()->after('employee_code');
            $table->string('member_number')->unique()->after('dob')->default('Test');
        });

        Schema::table('dependents', function (Blueprint $table) {
            $table->string('member_number')->unique()->after('name');
            $table->unsignedBigInteger('policy_id')->after('member_id');
            $table->foreign('policy_id')->references('id')->on('policies')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('members', function (Blueprint $table) {
            $table->dropUnique(['member_number']);
            $table->dropColumn(['dob', 'member_number']);
        });

        Schema::table('dependents', function (Blueprint $table) {
            $table->dropForeign(['policy_id']);
            $table->dropUnique(['member_number']);
            $table->dropColumn(['policy_id', 'member_number']);
        });
    }
};
