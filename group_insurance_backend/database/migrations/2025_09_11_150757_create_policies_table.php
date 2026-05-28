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
        Schema::create('policies', function (Blueprint $table) {
            $table->bigIncrements('id'); // Policy ID (PK)

            $table->unsignedBigInteger('org_id'); // Organization ID (FK)
            $table->enum('type', ['health', 'pa', 'term', 'affinity']); // Policy type
            $table->string('document_url', 500); // Policy document file URL

            $table->date('start_date'); // Policy start date
            $table->date('end_date');   // Policy end date

            $table->enum('status', ['active', 'inactive', 'expired']); // Policy status

            $table->timestamps();

            // Foreign key
            $table->foreign('org_id')
                ->references('id')
                ->on('organizations')
                ->onDelete('cascade'); // Delete policies if organization is deleted
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('policies');
    }
};
