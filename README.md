# Rakit PC Edukasi

Game edukasi untuk belajar merakit PC/komputer (materi alat, bahan, dan langkah
perakitan, plus kuis tiga level) untuk pelajar SMP, SMA/MA, dan SMK. Bisa dibuka di
browser dan dibungkus menjadi aplikasi Android (APK) memakai Capacitor.

- App ID Android: `id.ac.unuha.pti.firdaus.rakitpc` (sengaja berbeda dari game
  Bangun Datar, supaya kedua aplikasi bisa terpasang bersamaan di satu HP)
- Web: JavaScript biasa (tanpa framework), dibundel Vite
- Android: Capacitor 8 (folder `android/`), layar dikunci potret

## Struktur folder

```
rakit-pc-edukasi/
├── .github/workflows/build.yml   # Build APK otomatis di GitHub Actions
├── android/                      # Proyek Android (Capacitor)
├── public/                       # File statis, disalin apa adanya ke dist/
│   ├── assets/
│   │   ├── audio/                # backsound.mp3, klik.mp3
│   │   └── images/               # ilustrasi alat, bahan, langkah, dan soal (SVG)
│   ├── icons/                    # ikon aplikasi (SVG + PNG 192/512)
│   ├── manifest.json             # Manifest PWA (versi web)
│   └── sw.js                     # Service worker (versi web, tidak dipakai di APK)
├── src/
│   ├── main.js                   # Titik masuk: memuat CSS, config, data, lalu app
│   ├── app.js                    # Logika utama: router, halaman, kuis, skor, modal
│   ├── config/config.js          # Pengaturan: waktu, poin, audio, daftar avatar
│   ├── data/                     # Isi materi & bank soal (SMP, SMA, SMK)
│   │   ├── materi-buku.js  soal-buku.js   # Materi Pokok + soal dari dokumen buku (dibuat otomatis)
│   │   ├── materi-smp.js  materi-sma.js
│   │   ├── soal-smp.js    soal-sma.js
│   │   └── game/                 # Konten mini game
│   │       ├── rakit.js          # slot & komponen Rakit PC Virtual
│   │       ├── kartu.js          # pasangan istilah-fungsi
│   │       ├── detektif.js       # kasus error PC
│   │       └── kilat.js          # pernyataan benar/salah
│   ├── games/                    # Mini game (tab GAME)
│   │   ├── index.js              # menu hub + router #/game/...
│   │   ├── state.js              # penyimpanan bintang, statistik, hari beruntun
│   │   ├── misi.js  lencana.js   # misi harian & lencana
│   │   ├── ui.js                 # helper bersama (hasil, nada, acak)
│   │   └── rakit-virtual.js  susun-langkah.js  kartu-pasangan.js
│   │       detektif-error.js  kilat.js
│   ├── services/layanan-online.js  # Simulasi peringkat online
│   ├── ui/                       # Potongan tampilan: icons, avatars, konfeti, gambar
│   ├── utils/html.js             # Pembersih teks anti-XSS
│   └── styles/                   # CSS dipecah per bagian (urutan = urutan cascade)
│       ├── index.css             # Daftar @import (jangan ubah urutannya)
│       └── 01-dasar.css ... 14-game.css
├── tools/                        # Skrip pembuat aset (opsional)
├── index.html
├── capacitor.config.json
├── vite.config.js
├── eslint.config.js
└── package.json
```

## Mini game (tab GAME)

Lima game dan sistem hadiahnya ada di `src/games/`:

| Game | Cara main | Sumber isi |
|------|-----------|------------|
| Rakit PC Virtual | ketuk atau seret komponen ke slot yang benar | `data/game/rakit.js` |
| Susun Urutan Langkah | urutkan langkah perakitan | materi Langkah (`data/materi-*.js`) |
| Pasangkan Kartu | cocokkan istilah dengan fungsinya | `data/game/kartu.js` |
| Detektif Error | tebak penyebab PC bermasalah (5 kasus) | `data/game/detektif.js` |
| Kilat Benar/Salah | 10 pernyataan, 6 detik per soal | `data/game/kilat.js` |

- Setiap ronde memberi 1-3 bintang. Bintang menaikkan tingkat (Teknisi Pemula sampai Master Perakit).
- Tiap hari ada 3 misi baru (bonus bintang), plus 11 lencana yang bisa dibuka.
- Data game disimpan terpisah di `dataPemain.game` (localStorage), jadi skor kuis dan
  papan peringkat tidak terpengaruh.
- Isi game mengikuti jenjang pemain (SMP, SMA/MA, atau SMK; SMK dan SMA memakai data game yang sama).
- Menambah kasus detektif: tambahkan objek baru di `detektif.js`, pilihan pertama = jawaban benar
  (urutan diacak otomatis saat dimainkan).

Aturan sederhana saat menambah atau mengubah:

- Soal atau materi baru -> `src/data/`; isi mini game -> `src/data/game/`
- Angka seperti waktu, poin, atau nama avatar -> `src/config/config.js`
- Gambar yang dipanggil lewat teks path (`assets/images/...`) -> `public/assets/images/`
- Ganti musik latar -> timpa `public/assets/audio/backsound.mp3`
- Gaya baru -> tambahkan di file `src/styles/` yang sesuai
- Potongan tampilan yang dipakai ulang -> `src/ui/`

## Materi Pokok dan soal dari buku

Isi dari dokumen *Materi dan Soal Perakitan PC* sudah dimasukkan ke game:

- **Materi Pokok** (menu MATERI -> "Materi Pokok Kelas X"): 6-7 topik per kelas untuk
  SMP kelas 7-9, SMA/MA kelas 10-12, dan SMK (TKJ) kelas 10-12. Datanya di `src/data/materi-buku.js`.
- **Soal**: tiap kelas membawa 10 pilihan ganda + 3 esai (total 90 PG dan 27 esai) di
  `src/data/soal-buku.js`. Pembagian level otomatis: PG no. 1-4 = Easy, 5-7 = Normal,
  8-10 = Hard; esai no. 1 = Easy, 2 = Normal, 3 = Hard. Mau memindah soal ke level lain?
  Pindahkan objeknya ke array level yang diinginkan di berkas itu.
- Soal esai dinilai otomatis dengan **kata kunci** (`kataKunci`): jawaban benar jika memuat
  minimal 60% kelompok kata kunci. Tambahkan sinonim bila jawaban siswa yang benar sering ditolak.
- **SMK** adalah jenjang terpisah. Alat, bahan, langkah, dan soal umum SMK sama dengan SMA,
  ditambah materi dan soal khusus SMK. Skor dan papan peringkat SMK dipisah dari SMA.

### Foto materi dan soal

Daftar lengkap foto yang harus disiapkan ada di **`docs/DAFTAR_FOTO.md`** (77 gambar).
Foto tambahan (45 gambar) ada di **`docs/DAFTAR_FOTO_TAMBAHAN.md`**: 38 foto untuk Alat, Bahan, dan Langkah-Langkah, serta 7 foto untuk soal bergambar lama. Total semua foto: **122**. Jika foto baru belum ada, game otomatis memakai gambar ikon lama (SVG) untuk 45 foto tambahan ini.
Simpan di `public/assets/images/materi/` dengan nama persis seperti di daftar, lalu jalankan
`npm run foto` (otomatis juga saat `npm run dev` / `npm run build`).
Soal yang membutuhkan foto baru ikut dikuis setelah fotonya ada.

## Menjalankan di komputer

Butuh Node.js 22.

```
npm install
npm run dev        # lalu buka http://localhost:3000
```

Perintah lain:

```
npm run build      # hasil ke dist/
npm run preview    # lihat hasil build
npm run lint       # cek kualitas kode
```

Setelah `npm install` pertama, jangan lupa meng-commit `package-lock.json`.

## Membuat APK

**Otomatis (disarankan):** setiap `git push` ke GitHub menjalankan workflow
*Build APK*. Unduh hasilnya dari tab **Actions** -> run terbaru -> **Artifacts**
-> `rakit-pc-apk-debug`.

> Folder `.github/` harus berada di akar repositori. Kalau repositori Anda ada di
> folder induk (misalnya `game-edukasi/`) dan proyek ini hanya sub-foldernya,
> pindahkan `build.yml` ke `.github/workflows/` milik folder induk dan tambahkan
> `working-directory: rakit-pc-edukasi` pada setiap langkah.

**Manual di komputer** (butuh Android Studio / JDK 21 dan Android SDK):

```
npm run cap:sync        # build web lalu salin ke proyek Android
npm run cap:open        # buka di Android Studio, lalu Run / Build APK
```

Atau lewat terminal:

```
cd android
./gradlew assembleDebug      # Windows: gradlew.bat assembleDebug
```

APK ada di `android/app/build/outputs/apk/debug/app-debug.apk`.

## Catatan

- Font (Baloo 2 dan Nunito) diambil dari Google Fonts. Tanpa internet, game
  memakai font bulat bawaan HP dan tetap berjalan normal.
- Service worker hanya aktif di versi web yang di-hosting (bukan di localhost
  dan bukan di dalam APK), agar update aplikasi tidak tertahan cache lama.
- `dist/`, `node_modules/`, dan isi `android/app/src/main/assets/public` dibuat
  otomatis; jangan diedit dan tidak ikut Git.
- `tools/generate_svgs.cjs` membuat ulang ilustrasi SVG ke `public/assets/images/`.
  `tools/generate_audio.cjs` membuat audio sintetis ke `tools/output/` (tidak
  menimpa audio yang dipakai).
