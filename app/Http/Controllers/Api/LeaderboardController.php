<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LeaderboardEntry;
use App\Models\Player;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeaderboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'jenjang' => ['required', 'in:smp,sma,smk'],
            'level' => ['required', 'in:easy,normal,hard'],
            'player_key' => ['nullable', 'string', 'max:64'],
        ]);

        $sessionKey = $request->hasSession() ? $request->session()->get('auth_player_key') : null;
        $currentKey = $sessionKey ?: ($validated['player_key'] ?? null);

        // Hanya tampilkan pemain asli yang benar-benar mengerjakan kuis (tanpa data dummy/bot)
        $entries = LeaderboardEntry::query()
            ->where('is_real_player', true)
            ->where('jenjang', $validated['jenjang'])
            ->where('level', $validated['level'])
            ->orderByDesc('skor')
            ->orderBy('updated_at')
            ->limit(50)
            ->get()
            ->map(fn (LeaderboardEntry $e) => $e->toLeaderboardArray($currentKey))
            ->values();

        return response()->json([
            'online' => true,
            'sukses' => true,
            'sumber' => 'laravel_database',
            'daftar' => $entries,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'player_key' => ['nullable', 'string', 'max:64'],
            'jenjang' => ['required', 'in:smp,sma,smk'],
            'level' => ['required', 'in:easy,normal,hard'],
            'nama' => ['required', 'string', 'min:1', 'max:20'],
            'avatar' => ['required', 'string', 'max:32'],
            'kelas' => ['required', 'integer', 'min:7', 'max:12'],
            'skor' => ['required', 'integer', 'min:0', 'max:35000'],
        ]);

        $kelasValid = $validated['jenjang'] === 'smp' ? [7, 8, 9] : [10, 11, 12];
        if (! in_array((int) $validated['kelas'], $kelasValid, true)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Kelas tidak sesuai dengan jenjang yang dipilih.',
            ], 422);
        }

        $sessionKey = $request->hasSession() ? $request->session()->get('auth_player_key') : null;
        $playerKey = $sessionKey ?: ($validated['player_key'] ?? null);

        if ($playerKey && $this->adalahAkunTerdaftarMilikOrangLain($sessionKey, $playerKey)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Akses ditolak. Tidak dapat mengirim skor atas nama akun pemain lain.',
            ], 403);
        }

        $nama = strip_tags(trim($validated['nama']));

        $query = LeaderboardEntry::query()
            ->where('jenjang', $validated['jenjang'])
            ->where('level', $validated['level'])
            ->where('is_real_player', true);

        if ($playerKey) {
            $query->where('player_key', $playerKey);
        } else {
            $query->where('nama', $nama);
        }

        $existing = $query->first();

        if ($existing) {
            $existing->nama = $nama;
            $existing->avatar = $validated['avatar'];
            $existing->kelas = (int) $validated['kelas'];
            if ((int) $validated['skor'] > $existing->skor) {
                $existing->skor = (int) $validated['skor'];
                $existing->recorded_at = now()->toDateString();
            }
            $existing->save();
            $entry = $existing;
        } else {
            $entry = LeaderboardEntry::create([
                'player_key' => $playerKey,
                'nama' => $nama,
                'avatar' => $validated['avatar'],
                'jenjang' => $validated['jenjang'],
                'level' => $validated['level'],
                'kelas' => (int) $validated['kelas'],
                'skor' => (int) $validated['skor'],
                'is_real_player' => true,
                'recorded_at' => now()->toDateString(),
            ]);
        }

        return response()->json([
            'sukses' => true,
            'pesan' => 'Skor berhasil disimpan ke papan peringkat server Laravel!',
            'data' => $entry->toLeaderboardArray($playerKey),
        ]);
    }

    public function reset(Request $request): JsonResponse
    {
        $sessionKey = $request->hasSession() ? $request->session()->get('auth_player_key') : null;
        $playerKey = $request->input('player_key');

        if ($playerKey && $this->adalahAkunTerdaftarMilikOrangLain($sessionKey, $playerKey)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Akses ditolak. Tidak dapat mereset skor akun pemain lain.',
            ], 403);
        }

        $targetKey = $sessionKey ?: $playerKey;
        if ($targetKey) {
            LeaderboardEntry::where('is_real_player', true)
                ->where('player_key', $targetKey)
                ->delete();
        }

        return response()->json([
            'sukses' => true,
            'pesan' => 'Skor pemain pada papan peringkat telah direset.',
        ]);
    }

    private function adalahAkunTerdaftarMilikOrangLain(?string $sessionKey, string $playerKey): bool
    {
        if ($sessionKey === $playerKey) {
            return false;
        }

        return Player::where('player_key', $playerKey)
            ->whereNotNull('username')
            ->exists();
    }
}
