<?php

namespace App\Http\Controllers;

use App\Models\Player;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function me(Request $request): JsonResponse
    {
        $playerKey = $request->session()->get('auth_player_key');
        if (! $playerKey) {
            return response()->json([
                'authenticated' => false,
                'data' => null,
            ]);
        }

        $player = Player::with('quizScores')->where('player_key', $playerKey)->first();
        if (! $player) {
            $request->session()->forget('auth_player_key');

            return response()->json([
                'authenticated' => false,
                'data' => null,
            ]);
        }

        return response()->json([
            'authenticated' => true,
            'data' => $player->toAppPayload(),
        ]);
    }

    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama_panggilan' => ['required', 'string', 'min:2', 'max:15'],
            'username' => ['required', 'string', 'min:3', 'max:30', 'regex:/^[a-z0-9._]+$/', 'unique:players,username'],
            'password' => ['required', 'string', 'min:6', 'max:72'],
            'jenjang' => ['nullable', 'in:smp,sma,smk'],
            'kelas' => ['nullable', 'integer', 'min:7', 'max:12'],
        ], [
            'nama_panggilan.required' => 'Nama panggilan wajib diisi.',
            'nama_panggilan.min' => 'Nama panggilan minimal 2 karakter.',
            'nama_panggilan.max' => 'Nama panggilan maksimal 15 karakter.',
            'username.required' => 'Username wajib diisi.',
            'username.min' => 'Username minimal 3 karakter.',
            'username.max' => 'Username maksimal 30 karakter.',
            'username.regex' => 'Username hanya boleh huruf kecil, angka, titik (.), atau garis bawah (_).',
            'username.unique' => 'Username sudah dipakai. Coba username lain atau pilih Masuk.',
            'password.required' => 'Password wajib diisi.',
            'password.min' => 'Password minimal 6 karakter.',
            'jenjang.in' => 'Pilihan jenjang tidak valid.',
        ]);

        $jenjang = $validated['jenjang'] ?? 'smp';
        $kelasValid = $jenjang === 'smp' ? [7, 8, 9] : [10, 11, 12];
        $kelas = isset($validated['kelas']) ? (int) $validated['kelas'] : $kelasValid[0];
        if (! in_array($kelas, $kelasValid, true)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Kelas tidak sesuai dengan jenjang yang dipilih.',
            ], 422);
        }

        $namaAman = strip_tags(trim($validated['nama_panggilan']));
        $username = strtolower(trim($validated['username']));
        $playerKey = 'usr_' . Str::lower(Str::random(16));

        $player = Player::create([
            'player_key' => $playerKey,
            'username' => $username,
            'password' => Hash::make($validated['password']),
            'nama' => $namaAman,
            'avatar' => 'cowok1',
            'jenjang' => $jenjang,
            'kelas' => $kelas,
            'no_teknisi' => 'TKN-' . random_int(1000, 9999),
            'vol_backsound' => 0.6,
            'vol_klik' => 0.8,
        ]);

        $player->load('quizScores');
        $request->session()->regenerate();
        $request->session()->put('auth_player_key', $player->player_key);

        return response()->json([
            'sukses' => true,
            'pesan' => 'Akun berhasil dibuat! Selamat datang, ' . $player->nama . '.',
            'csrfToken' => csrf_token(),
            'data' => $player->toAppPayload(),
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string'],
        ], [
            'username.required' => 'Username wajib diisi.',
            'password.required' => 'Password wajib diisi.',
        ]);

        $username = strtolower(trim($validated['username']));
        $player = Player::with('quizScores')->where('username', $username)->first();

        if (! $player || ! $player->password || ! Hash::check($validated['password'], $player->password)) {
            return response()->json([
                'sukses' => false,
                'message' => 'Username atau password salah. Silakan cek kembali.',
            ], 422);
        }

        $request->session()->regenerate();
        $request->session()->put('auth_player_key', $player->player_key);

        return response()->json([
            'sukses' => true,
            'pesan' => 'Berhasil masuk! Selamat datang kembali, ' . $player->nama . '.',
            'csrfToken' => csrf_token(),
            'data' => $player->toAppPayload(),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->session()->forget('auth_player_key');
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'sukses' => true,
            'pesan' => 'Kamu telah keluar dari akun.',
            'csrfToken' => csrf_token(),
        ]);
    }
}
