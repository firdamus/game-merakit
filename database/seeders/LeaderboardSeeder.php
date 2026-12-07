<?php

namespace Database\Seeders;

use App\Models\LeaderboardEntry;
use Illuminate\Database\Seeder;

class LeaderboardSeeder extends Seeder
{
    /**
     * Papan peringkat tidak menggunakan data dummy/hardcoded.
     * Menjalankan seeder ini membersihkan entri dummy lama (is_real_player = false) bila ada.
     */
    public function run(): void
    {
        LeaderboardEntry::where('is_real_player', false)->delete();
    }
}
