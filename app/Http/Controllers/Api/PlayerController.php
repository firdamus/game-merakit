<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Player;
use App\Models\QuizScore;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PlayerController extends Controller
{
    public function show(Request $request, string $playerKey): JsonResponse
    {
        $key = $this->sanitizeKey($playerKey);
        $player = Player::with('quizScores')->where('player_key', $key)->first();

        if (! $player) {
            return response()->json([
                'sukses' => true,
                'ditemukan' => false,
                'data' => null,
            ]);
        }

        if ($this->tidakBerhakAkses($request, $player)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Akses ditolak. Silakan masuk dengan akun pemilik data ini.',
            ], 403);
        }

        return response()->json([
            'sukses' => true,
            'ditemukan' => true,
            'data' => $player->toAppPayload(),
        ]);
    }

    public function upsert(Request $request, string $playerKey): JsonResponse
    {
        $key = $this->sanitizeKey($playerKey);
        $existing = Player::where('player_key', $key)->first();

        if ($existing && $this->tidakBerhakAkses($request, $existing)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Akses ditolak. Tidak dapat mengubah data akun pemain lain.',
            ], 403);
        }

        $validated = $request->validate([
            'profil' => ['required', 'array'],
            'profil.nama' => ['required', 'string', 'min:1', 'max:20'],
            'profil.avatar' => ['required', 'string', 'max:32'],
            'profil.jenjang' => ['required', 'in:smp,sma,smk'],
            'profil.kelas' => ['required', 'integer', 'min:7', 'max:12'],
            'profil.noTeknisi' => ['nullable', 'string', 'max:20'],
            'pengaturan' => ['nullable', 'array'],
            'pengaturan.volBacksound' => ['nullable', 'numeric', 'min:0', 'max:1'],
            'pengaturan.volKlik' => ['nullable', 'numeric', 'min:0', 'max:1'],
            'skor' => ['nullable', 'array'],
            'game' => ['nullable', 'array'],
        ]);

        $profil = $validated['profil'];
        $kelasValid = $profil['jenjang'] === 'smp' ? [7, 8, 9] : [10, 11, 12];
        if (! in_array((int) $profil['kelas'], $kelasValid, true)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Kelas tidak sesuai dengan jenjang yang dipilih.',
            ], 422);
        }

        $pengaturan = $validated['pengaturan'] ?? [];

        $player = Player::updateOrCreate(
            ['player_key' => $key],
            [
                'nama' => strip_tags(trim($profil['nama'])),
                'avatar' => $profil['avatar'],
                'jenjang' => $profil['jenjang'],
                'kelas' => (int) $profil['kelas'],
                'no_teknisi' => $profil['noTeknisi'] ?? null,
                'vol_backsound' => isset($pengaturan['volBacksound']) ? (float) $pengaturan['volBacksound'] : 0.6,
                'vol_klik' => isset($pengaturan['volKlik']) ? (float) $pengaturan['volKlik'] : 0.8,
                'game_state' => $validated['game'] ?? null,
            ]
        );

        if (! empty($validated['skor']) && is_array($validated['skor'])) {
            foreach (['smp', 'sma', 'smk'] as $jenjang) {
                if (! isset($validated['skor'][$jenjang]) || ! is_array($validated['skor'][$jenjang])) {
                    continue;
                }
                foreach (['easy', 'normal', 'hard'] as $level) {
                    $item = $validated['skor'][$jenjang][$level] ?? null;
                    if (! is_array($item)) {
                        continue;
                    }
                    QuizScore::updateOrCreate(
                        [
                            'player_id' => $player->id,
                            'jenjang' => $jenjang,
                            'level' => $level,
                        ],
                        [
                            'tertinggi' => min(35000, max(0, (int) ($item['tertinggi'] ?? 0))),
                            'maks' => min(35000, max(1, (int) ($item['maks'] ?? 15000))),
                            'benar' => max(0, (int) ($item['benar'] ?? 0)),
                            'salah' => max(0, (int) ($item['salah'] ?? 0)),
                            'percobaan' => max(0, (int) ($item['percobaan'] ?? 0)),
                        ]
                    );
                }
            }
        }

        $player->load('quizScores');

        return response()->json([
            'sukses' => true,
            'pesan' => 'Data pemain berhasil disimpan ke server Laravel.',
            'data' => $player->toAppPayload(),
        ]);
    }

    public function destroy(Request $request, string $playerKey): JsonResponse
    {
        $key = $this->sanitizeKey($playerKey);
        $player = Player::where('player_key', $key)->first();

        if ($player && $this->tidakBerhakAkses($request, $player)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Akses ditolak. Tidak dapat menghapus akun pemain lain.',
            ], 403);
        }

        if ($player) {
            $player->delete();
        }

        return response()->json([
            'sukses' => true,
            'pesan' => 'Data pemain berhasil dihapus dari server.',
        ]);
    }

    private function tidakBerhakAkses(Request $request, Player $player): bool
    {
        if (empty($player->username)) {
            return false;
        }

        $sessionKey = $request->hasSession() ? $request->session()->get('auth_player_key') : null;

        return $sessionKey !== $player->player_key;
    }

    private function sanitizeKey(string $playerKey): string
    {
        $clean = preg_replace('/[^a-zA-Z0-9_-]/', '', $playerKey);

        return substr($clean ?: 'guest', 0, 64);
    }
}
