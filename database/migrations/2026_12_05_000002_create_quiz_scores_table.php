<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_scores', function (Blueprint $table) {
            $table->id();
            $table->foreignId('player_id')->constrained('players')->cascadeOnDelete();
            $table->string('jenjang', 10);
            $table->string('level', 16);
            $table->unsignedInteger('tertinggi')->default(0);
            $table->unsignedInteger('maks')->default(35000);
            $table->unsignedInteger('benar')->default(0);
            $table->unsignedInteger('salah')->default(0);
            $table->unsignedInteger('percobaan')->default(0);
            $table->timestamps();

            $table->unique(['player_id', 'jenjang', 'level']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_scores');
    }
};
