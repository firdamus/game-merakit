<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leaderboard_entries', function (Blueprint $table) {
            $table->id();
            $table->string('player_key', 64)->nullable()->index();
            $table->string('nama', 40);
            $table->string('avatar', 32)->default('cowok1');
            $table->string('jenjang', 10);
            $table->string('level', 16);
            $table->unsignedTinyInteger('kelas')->default(7);
            $table->unsignedInteger('skor')->default(0);
            $table->boolean('is_real_player')->default(false);
            $table->date('recorded_at')->nullable();
            $table->timestamps();

            $table->index(['jenjang', 'level', 'skor']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leaderboard_entries');
    }
};
