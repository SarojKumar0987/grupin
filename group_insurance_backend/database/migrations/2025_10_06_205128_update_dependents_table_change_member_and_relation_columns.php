<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        
        DB::statement('ALTER TABLE dependents MODIFY relation VARCHAR(100)');


    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
      

        // Change relation back to enum if needed
        DB::statement("ALTER TABLE dependents MODIFY relation ENUM('spouse', 'child', 'parent', 'other')");

    }
};
