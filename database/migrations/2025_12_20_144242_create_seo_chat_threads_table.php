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
        Schema::create('seo_chat_threads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seo_job_id')->constrained('seo_jobs')->cascadeOnDelete();
            $table->string('item_id');
            $table->timestamps();
            $table->unique(['seo_job_id', 'item_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seo_chat_threads');
    }
};
