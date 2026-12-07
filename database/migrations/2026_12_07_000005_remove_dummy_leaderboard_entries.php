<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('leaderboard_entries')) {
            DB::table('leaderboard_entries')
                ->where('is_real_player', false)
                ->delete();
        }
    }

    public function down(): void
    {
        // Tidak mengembalikan data dummy.
    }
};
