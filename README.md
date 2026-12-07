# Rakit PC Edukasi (Full-Stack Laravel)

Aplikasi **Full-Stack Laravel** game edukasi untuk belajar merakit PC/komputer (materi pokok, alat, bahan, langkah perakitan, video YouTube terkurasi per kelas, kuis tiga level, serta 6 mini game dengan **Boni Run** di posisi teratas) untuk pelajar **SMP (Kelas 7–9)**, **SMA/MA (Kelas 10–12)**, dan **SMK TKJ (Kelas 10–12)**.
Dikembangkan oleh **Firdaus P.K.R** — Fakultas Ilmu Pendidikan, Universitas Nurul Huda (UNUHA).

- **Backend:** Laravel (PHP 8.3+), Eloquent ORM, MySQL / MariaDB (`rakit_pc_edukasi`), REST API (`/api/player`, `/api/leaderboard`, `/api/foto-materi`, `/api/video-materi`), Autentikasi Sesi (`/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me`), Blade Templates
- **Frontend:** Laravel Vite Plugin, JavaScript ES Modules (`resources/js/`), CSS Modular (`resources/css/`)
- **Android:** Capacitor 8 (folder `android/`), App ID `id.ac.unuha.pti.firdaus.rakitpc`

## Menjalankan Aplikasi Full-Stack Laravel

Butuh PHP 8.3+, MySQL/MariaDB (XAMPP) atau SQLite, Composer, dan Node.js 22+.

```bash
# 1. Pastikan database sudah disiapkan (MySQL `rakit_pc_edukasi` atau SQLite)
php artisan migrate --seed

# 2. Instal dependensi frontend & build aset Vite
npm install
npm run build

# 3. Jalankan server Laravel
php artisan serve
# Buka http://127.0.0.1:8000

# Atau agar bisa diakses perangkat lain dalam 1 jaringan Wi-Fi (LAN):
php artisan serve --host=0.0.0.0 --port=8000
```

> Catatan untuk Windows dengan XAMPP: jika `php` belum ada di PATH global, jalankan menggunakan `C:\xampp\php\php.exe artisan serve`.

Perintah pengembangan & pengujian:

```bash
npm run dev        # server dev Vite (hot reload)
npm run build      # build aset ke public/build/
npm run lint       # cek kualitas kode JS (ESLint)
npm run foto       # perbarui daftar-foto.json dari public/assets/images/materi/
php artisan test   # jalankan pengujian otomatis PHPUnit
```

## Struktur Folder Laravel

```text
rakit-pc-edukasi/
├── app/
│   ├── Http/Controllers/
│   │   ├── AppController.php              # Render Blade utama & konfigurasi awal
│   │   ├── AuthController.php             # Daftar, masuk, keluar, & cek sesi (/auth/*)
│   │   └── Api/
│   │       ├── AssetController.php        # Scan otomatis foto & video lokal (/api/foto-materi, /api/video-materi)
│   │       ├── LeaderboardController.php  # Papan peringkat database (/api/leaderboard)
│   │       └── PlayerController.php       # Profil, skor, & progres game (/api/player/{key})
│   └── Models/
│       ├── Player.php
│       ├── QuizScore.php
│       └── LeaderboardEntry.php
├── database/
│   ├── migrations/                        # Skema tabel players, quiz_scores, leaderboard_entries
│   └── seeders/LeaderboardSeeder.php      # Data awal papan peringkat terpisah SMP, SMA/MA, SMK
├── resources/
│   ├── views/
│   │   ├── layouts/app.blade.php          # Layout utama + @vite
│   │   ├── app.blade.php                  # Halaman utama aplikasi
│   │   └── partials/                      # cover, login, navbar, footer-nav, modals
│   ├── css/                               # Stylesheet modular (app.css + 01..20)
│   └── js/
│       ├── app.js                         # Router, materi, video player, kuis, skor, & modal
│       ├── config/config.js               # Konfigurasi jenjang, avatar, waktu, & skor
│       ├── data/                          # Materi, soal, video YouTube per kelas, & data mini-game
│       ├── games/                         # 6 mini-game + sistem misi, lencana, & musik
│       ├── services/layanan-online.js     # Klien REST API Laravel + sinkronisasi offline
│       └── ui/                            # Ikon SVG, avatar, kartu profil, ilustrasi, animasi
├── routes/
│   ├── web.php                            # Rute halaman utama (/) & auth (/auth/*)
│   └── api.php                            # Endpoint REST API (/api/*)
├── public/
│   ├── assets/                            # Gambar, audio, video lokal, aset Boni Run
│   ├── manifest.json & sw.js              # Konfigurasi PWA
│   └── build/                             # Hasil bundel Laravel Vite
└── tests/Feature/RakitPcFullStackTest.php # Pengujian otomatis fitur Full-Stack Laravel
```

## Mini Game (Tab GAME)

Keenam mini-game berada di `resources/js/games/` dan masing-masing sudah memiliki materi khusus untuk **SMP**, **SMA/MA**, dan **SMK (TKJ)**:

| Game | Cara main | Sumber isi |
|------|-----------|------------|
| Boni Run | Platformer 5 level; sundul kotak `?` untuk soal pilihan ganda | `resources/js/data/game/boni.js` + bank soal |
| Rakit PC Virtual | Ketuk atau seret komponen ke slot motherboard yang benar | `resources/js/data/game/rakit.js` |
| Susun Urutan Langkah | Urutkan langkah perakitan dari awal hingga uji nyala | `resources/js/data/materi-*.js` |
| Pasangkan Kartu | Cocokkan istilah komponen dengan fungsinya | `resources/js/data/game/kartu.js` |
| Detektif Error | Analisis gejala kerusakan PC dan pilih penyebab tepat (5 kasus) | `resources/js/data/game/detektif.js` |
| Kilat Benar/Salah | 10 pernyataan cepat (6 detik per soal) dengan sistem kombo | `resources/js/data/game/kilat.js` |

## Video Pembelajaran & Foto Materi

- **Video YouTube Terkurasi:** Berada di `resources/js/data/materi-video.js`, disesuaikan per jenjang dan kelas (SMP 7–9, SMA 10–12, SMK 10–12), dapat diputar langsung (embed) di halaman aplikasi atau dibuka di YouTube.
- **Video Lokal:** Taruh file `.mp4` / `.webm` di `public/assets/videos/` agar otomatis terdeteksi oleh `AssetController::scanVideoMateri()`.
- **Foto Materi & Soal:** Simpan di `public/assets/images/materi/` lalu jalankan `npm run foto` (otomatis jalan saat `npm run dev` / `npm run build`).

## Catatan Android (Capacitor)

Karena aplikasi ini menggunakan backend Full-Stack Laravel (Blade + API + database), untuk menjalankan APK Android secara penuh:
1. Deploy backend Laravel ke server (atau jalankan di jaringan lokal `php artisan serve --host=0.0.0.0 --port=8000`).
2. Tambahkan properti `"server": { "url": "https://domain-laravel-anda.com" }` pada `capacitor.config.json`.
3. Jalankan `npm run cap:sync` lalu build APK melalui Android Studio (`npm run cap:open`) atau `./gradlew assembleDebug`.
