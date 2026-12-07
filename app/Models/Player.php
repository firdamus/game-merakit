<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Player extends Model
{
    protected $fillable = [
        'player_key',
        'username',
        'password',
        'nama',
        'avatar',
        'jenjang',
        'kelas',
        'no_teknisi',
        'vol_backsound',
        'vol_klik',
        'game_state',
    ];

    protected $hidden = [
        'password',
    ];

    protected function casts(): array
    {
        return [
            'kelas' => 'integer',
            'vol_backsound' => 'float',
            'vol_klik' => 'float',
            'game_state' => 'array',
        ];
    }

    public function quizScores(): HasMany
    {
        return $this->hasMany(QuizScore::class);
    }

    /**
     * Format data pemain sesuai struktur state frontend aplikasi.
     */
    public function toAppPayload(): array
    {
        $jenjangList = ['smp', 'sma', 'smk'];
        $levelList = ['easy', 'normal', 'hard'];

        $skor = [];
        foreach ($jenjangList as $j) {
            $skor[$j] = [];
            foreach ($levelList as $l) {
                $skor[$j][$l] = [
                    'tertinggi' => 0,
                    'maks' => 15000,
                    'benar' => 0,
                    'salah' => 0,
                    'percobaan' => 0,
                ];
            }
        }

        foreach ($this->quizScores as $row) {
            if (isset($skor[$row->jenjang][$row->level])) {
                $skor[$row->jenjang][$row->level] = [
                    'tertinggi' => (int) $row->tertinggi,
                    'maks' => (int) $row->maks,
                    'benar' => (int) $row->benar,
                    'salah' => (int) $row->salah,
                    'percobaan' => (int) $row->percobaan,
                ];
            }
        }

        $payload = [
            'versi' => 1,
            'playerKey' => $this->player_key,
            'username' => $this->username,
            'isAuthenticated' => ! empty($this->username),
            'profil' => [
                'nama' => $this->nama,
                'avatar' => $this->avatar,
                'jenjang' => $this->jenjang,
                'kelas' => (int) $this->kelas,
            ],
            'pengaturan' => [
                'volBacksound' => (float) $this->vol_backsound,
                'volKlik' => (float) $this->vol_klik,
            ],
            'skor' => $skor,
            'antrean' => [],
        ];

        if ($this->no_teknisi) {
            $payload['profil']['noTeknisi'] = $this->no_teknisi;
        }

        if (is_array($this->game_state)) {
            $payload['game'] = $this->game_state;
        }

        return $payload;
    }
}
