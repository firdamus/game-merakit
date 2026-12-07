<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuizScore extends Model
{
    protected $fillable = [
        'player_id',
        'jenjang',
        'level',
        'tertinggi',
        'maks',
        'benar',
        'salah',
        'percobaan',
    ];

    protected function casts(): array
    {
        return [
            'tertinggi' => 'integer',
            'maks' => 'integer',
            'benar' => 'integer',
            'salah' => 'integer',
            'percobaan' => 'integer',
        ];
    }

    public function player(): BelongsTo
    {
        return $this->belongsTo(Player::class);
    }
}
