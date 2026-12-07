<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LeaderboardEntry extends Model
{
    protected $fillable = [
        'player_key',
        'nama',
        'avatar',
        'jenjang',
        'level',
        'kelas',
        'skor',
        'is_real_player',
        'recorded_at',
    ];

    protected function casts(): array
    {
        return [
            'kelas' => 'integer',
            'skor' => 'integer',
            'is_real_player' => 'boolean',
            'recorded_at' => 'date',
        ];
    }

    public function toLeaderboardArray(?string $currentPlayerKey = null): array
    {
        $adalahSaya = $currentPlayerKey !== null
            && $this->player_key !== null
            && $this->player_key === $currentPlayerKey;

        return [
            'id' => $this->id,
            // Jangan ekspos playerKey milik pemain lain di endpoint publik
            'playerKey' => $adalahSaya ? $this->player_key : null,
            'nama' => $this->nama,
            'avatar' => $this->avatar,
            'kelas' => (int) $this->kelas,
            'skor' => (int) $this->skor,
            'tanggal' => $this->recorded_at?->format('Y-m-d') ?? $this->updated_at?->format('Y-m-d'),
            'adalahPemainAsli' => (bool) $this->is_real_player,
            'adalahSaya' => $adalahSaya,
        ];
    }
}
