<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('players', function (Blueprint $table) {
            $table->id();
            $table->string('player_key', 64)->unique();
            $table->string('nama', 20)->default('Guest');
            $table->string('avatar', 32)->default('cowok1');
            $table->string('jenjang', 10)->default('smp');
            $table->unsignedTinyInteger('kelas')->default(7);
            $table->string('no_teknisi', 20)->nullable();
            $table->decimal('vol_backsound', 3, 2)->default(0.60);
            $table->decimal('vol_klik', 3, 2)->default(0.80);
            $table->json('game_state')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('players');
    }
};
