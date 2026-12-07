<?php

namespace Tests\Feature;

use App\Models\LeaderboardEntry;
use App\Models\Player;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RakitPcFullStackTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_cover_with_unuha_logo_and_author_credit(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('MERAKIT PC');
        $response->assertSee('By Firdaus P.K.R');
        $response->assertSee('assets/images/logo-unuha-fip.png');
        $response->assertSee('Buat akunmu');
        $response->assertSee('auth-jenjang');
        $response->assertSee('auth-kelas');
        $response->assertDontSee('edit-jenjang-pemain');
        $response->assertDontSee('edit-kelas-pemain');
        $response->assertDontSee('select-jenjang-pemain');
        $response->assertDontSee('btn-reset-data');
        $response->assertSee('Nanti saja, belajar tanpa akun');
        $response->assertSee('kanvas-pesawat-login');
        $response->assertSee('window.LARAVEL_CONFIG', false);
    }

    public function test_auth_register_login_me_and_logout_flow(): void
    {
        // Daftar akun baru dengan jenjang & kelas
        $register = $this->postJson('/auth/register', [
            'nama_panggilan' => 'Cahya',
            'username' => 'cahya.ai',
            'password' => 'rahasia123',
            'jenjang' => 'smk',
            'kelas' => 11,
        ]);

        $register->assertStatus(201)
            ->assertJsonPath('sukses', true)
            ->assertJsonPath('data.username', 'cahya.ai')
            ->assertJsonPath('data.profil.nama', 'Cahya')
            ->assertJsonPath('data.profil.jenjang', 'smk')
            ->assertJsonPath('data.profil.kelas', 11)
            ->assertJsonPath('data.isAuthenticated', true)
            ->assertJsonStructure(['csrfToken']);

        $registeredKey = $register->json('data.playerKey');

        // Jenjang dan kelas tidak cocok ditolak
        $this->postJson('/auth/register', [
            'nama_panggilan' => 'Budi',
            'username' => 'budi.test',
            'password' => 'rahasia123',
            'jenjang' => 'smp',
            'kelas' => 12,
        ])->assertStatus(422);

        // Username duplikat ditolak
        $this->postJson('/auth/register', [
            'nama_panggilan' => 'Cahya Lain',
            'username' => 'cahya.ai',
            'password' => 'rahasia123',
        ])->assertStatus(422);

        // Cek sesi aktif via /auth/me
        $this->getJson('/auth/me')
            ->assertStatus(200)
            ->assertJsonPath('authenticated', true)
            ->assertJsonPath('data.username', 'cahya.ai');

        // Keluar akun
        $this->postJson('/auth/logout')
            ->assertStatus(200)
            ->assertJsonPath('sukses', true)
            ->assertJsonStructure(['csrfToken']);

        $this->getJson('/auth/me')
            ->assertStatus(200)
            ->assertJsonPath('authenticated', false);

        // Proteksi IDOR: tanpa sesi login, akun terdaftar tidak boleh dibaca, diubah, atau dihapus
        $this->getJson("/api/player/{$registeredKey}")->assertStatus(403);
        $this->putJson("/api/player/{$registeredKey}", [
            'profil' => [
                'nama' => 'Peretas',
                'avatar' => 'cowok1',
                'jenjang' => 'smk',
                'kelas' => 11,
            ],
        ])->assertStatus(403);
        $this->deleteJson("/api/player/{$registeredKey}")->assertStatus(403);

        // Login gagal jika password salah
        $this->postJson('/auth/login', [
            'username' => 'cahya.ai',
            'password' => 'salah123',
        ])->assertStatus(422);

        // Login berhasil dengan kredensial benar
        $this->postJson('/auth/login', [
            'username' => 'cahya.ai',
            'password' => 'rahasia123',
        ])->assertStatus(200)
            ->assertJsonPath('sukses', true)
            ->assertJsonPath('data.profil.nama', 'Cahya')
            ->assertJsonStructure(['csrfToken']);

        // Setelah login kembali, pemilik akun berhak mengakses datanya
        $this->getJson("/api/player/{$registeredKey}")
            ->assertStatus(200)
            ->assertJsonPath('data.username', 'cahya.ai');
    }

    public function test_health_and_foto_materi_endpoints_return_ok(): void
    {
        $this->getJson('/api/health')
            ->assertStatus(200)
            ->assertJson([
                'status' => 'ok',
                'stack' => 'Full-Stack Laravel',
            ]);

        $this->getJson('/api/foto-materi')
            ->assertStatus(200);

        $this->getJson('/api/video-materi')
            ->assertStatus(200);
    }

    public function test_leaderboard_api_uses_only_real_players_and_protects_player_keys(): void
    {
        // Awalnya kosong (tanpa pemain dummy/hardcoded)
        $listResponse = $this->getJson('/api/leaderboard?jenjang=smp&level=easy');

        $listResponse->assertStatus(200)
            ->assertJsonPath('online', true)
            ->assertJsonPath('sumber', 'laravel_database')
            ->assertJsonCount(0, 'daftar');

        $storeResponse = $this->postJson('/api/leaderboard', [
            'player_key' => 'plr_test_001',
            'jenjang' => 'smp',
            'level' => 'easy',
            'nama' => 'Firdaus',
            'avatar' => 'cowok1',
            'kelas' => 8,
            'skor' => 14000,
        ]);

        $storeResponse->assertStatus(200)
            ->assertJsonPath('sukses', true)
            ->assertJsonPath('data.nama', 'Firdaus')
            ->assertJsonPath('data.skor', 14000)
            ->assertJsonPath('data.adalahSaya', true);

        // Permintaan dari pemain lain tidak boleh melihat playerKey milik plr_test_001
        $otherView = $this->getJson('/api/leaderboard?jenjang=smp&level=easy&player_key=plr_other');
        $otherView->assertJsonCount(1, 'daftar');
        $firdausRow = collect($otherView->json('daftar'))->firstWhere('nama', 'Firdaus');
        $this->assertNotNull($firdausRow);
        $this->assertNull($firdausRow['playerKey']);
        $this->assertFalse($firdausRow['adalahSaya']);

        // Permintaan dengan player_key sendiri menandai adalahSaya = true
        $ownView = $this->getJson('/api/leaderboard?jenjang=smp&level=easy&player_key=plr_test_001');
        $ownRow = collect($ownView->json('daftar'))->firstWhere('nama', 'Firdaus');
        $this->assertTrue($ownRow['adalahSaya']);

        $this->assertDatabaseHas('leaderboard_entries', [
            'player_key' => 'plr_test_001',
            'jenjang' => 'smp',
            'level' => 'easy',
            'skor' => 14000,
            'is_real_player' => true,
        ]);

        // Reset removes only that player's entry
        $this->postJson('/api/leaderboard/reset', ['player_key' => 'plr_test_001'])
            ->assertStatus(200)
            ->assertJsonPath('sukses', true);

        $this->assertDatabaseMissing('leaderboard_entries', [
            'player_key' => 'plr_test_001',
        ]);
        $this->assertSame(0, LeaderboardEntry::count());
    }

    public function test_player_api_persists_profile_scores_and_validates_grade(): void
    {
        // Kelas yang tidak sesuai jenjang ditolak (422)
        $this->putJson('/api/player/plr_invalid_grade', [
            'profil' => [
                'nama' => 'Salah Kelas',
                'avatar' => 'cowok1',
                'jenjang' => 'smp',
                'kelas' => 12,
            ],
        ])->assertStatus(422);

        $payload = [
            'profil' => [
                'nama' => 'Firdaus PKR',
                'avatar' => 'cowok2',
                'jenjang' => 'smk',
                'kelas' => 11,
                'noTeknisi' => 'TKN-2026',
            ],
            'pengaturan' => [
                'volBacksound' => 0.5,
                'volKlik' => 0.9,
            ],
            'skor' => [
                'smk' => [
                    'easy' => [
                        'tertinggi' => 13000,
                        'maks' => 15000,
                        'benar' => 11,
                        'salah' => 1,
                        'percobaan' => 2,
                    ],
                ],
            ],
            'game' => [
                'bintang' => 12,
                'boni' => [
                    'buka' => 3,
                    'bintang' => ['1' => 3, '2' => 3],
                ],
            ],
        ];

        $this->putJson('/api/player/plr_firdaus', $payload)
            ->assertStatus(200)
            ->assertJsonPath('sukses', true)
            ->assertJsonPath('data.profil.nama', 'Firdaus PKR')
            ->assertJsonPath('data.skor.smk.easy.tertinggi', 13000)
            ->assertJsonPath('data.game.boni.buka', 3);

        $this->getJson('/api/player/plr_firdaus')
            ->assertStatus(200)
            ->assertJsonPath('ditemukan', true)
            ->assertJsonPath('data.profil.jenjang', 'smk');

        $this->deleteJson('/api/player/plr_firdaus')
            ->assertStatus(200)
            ->assertJsonPath('sukses', true);

        $this->assertNull(Player::where('player_key', 'plr_firdaus')->first());
    }
}
