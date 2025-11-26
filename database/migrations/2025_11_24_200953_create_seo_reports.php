<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void {
        Schema::create('seo_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seo_job_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained();
            $table->string('url');
            $table->string('storage_path'); // chemin S3
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('seo_reports');
    }
};
