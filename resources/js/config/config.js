// src/config/config.js
// Konfigurasi Terpusat Aplikasi Merakit PC Edukasi
// Anda dapat mengubah batas waktu, jumlah soal, bobot poin, dan predikat di file ini.

const CONFIG = {
  // Versi skema data untuk memudahkan migrasi di masa depan
  VERSI_DATA: 1,

  // Kunci penyimpanan lokal (cache offline & identitas pemain)
  KUNCI_STORAGE: "rakitpc_data",
  KUNCI_SERVER_PALSU: "rakitpc_leaderboard_cache",
  KUNCI_PLAYER_KEY: "rakitpc_player_key",

  // Mode Layanan: "laravel" (Full-Stack Laravel Backend API + fallback offline)
  MODE_ONLINE: "laravel",
  API_BASE: (typeof window !== "undefined" && window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.apiBase) || "/api",
  ASSET_BASE: (typeof window !== "undefined" && window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.assetBase) || "/",

  // Pengaturan Berkas Audio (Fallback ke Web Audio API Synthesizer jika berkas tidak ditemukan)
  AUDIO: {
    fileBacksound: ((typeof window !== "undefined" && window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.assetBase) || "/") + "assets/audio/backsound.mp3",
    fileKlik: ((typeof window !== "undefined" && window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.assetBase) || "/") + "assets/audio/klik.mp3",
    bawaanVolBacksound: 0.6,
    bawaanVolKlik: 0.8
  },

  // Profil Bawaan Pemain (Sebelum diubah)
  // Sesuai panduan Bagian 1.d: Bawaan jenjang SMP, Kelas 7, Akun Guest
  PROFIL_DEFAULT: {
    nama: "Guest",
    avatar: "cowok1", // Opsi: "cowok1", "cowok2", "cowok3", "cewek1", "cewek2", "cewek3"
    jenjang: "smp", // "smp", "sma", atau "smk"
    kelas: 7        // SMP: 7, 8, 9; SMA: 10, 11, 12
  },

  // Daftar Pilihan Jenjang & Kelas
  JENJANG_PILIHAN: {
    smp: {
      label: "SMP",
      subLabel: "Sekolah Menengah Pertama",
      kelas: [7, 8, 9]
    },
    sma: {
      label: "SMA/MA",
      subLabel: "Sekolah Menengah Atas / Madrasah Aliyah",
      kelas: [10, 11, 12]
    },
    smk: {
      label: "SMK",
      subLabel: "Sekolah Menengah Kejuruan (Teknik Komputer dan Jaringan)",
      kelas: [10, 11, 12]
    }
  },

  // Daftar Avatar Karakter (3 laki-laki, 3 perempuan)
  AVATAR_LIST: [
    { id: "cowok1", nama: "Raka" },
    { id: "cowok2", nama: "Bima" },
    { id: "cowok3", nama: "Dito" },
    { id: "cewek1", nama: "Nala" },
    { id: "cewek2", nama: "Sinta" },
    { id: "cewek3", nama: "Maya" }
  ],

  // Aturan & Batas Waktu Kuis per Level (Detik)
  // EASY: Tanpa batas waktu (0), skor berjalan tampil, umpan balik langsung per soal
  // NORMAL: PG 60 detik (1 menit), Esai 180 detik (3 menit), skor berjalan disembunyikan
  // HARD: PG 45 detik, Esai 120 detik (2 menit), skor berjalan disembunyikan
  KUIS: {
    easy: {
      label: "EASY",
      deskripsi: "Mengenali nama dan fungsi dasar komponen PC",
      batasWaktuPG: 0,          // 0 = tanpa batas waktu
      batasWaktuEsai: 0,        // 0 = tanpa batas waktu
      tampilkanSkorBerjalan: true,
      umpanBalikLangsung: true
    },
    normal: {
      label: "NORMAL",
      deskripsi: "Memahami fungsi, perbedaan, dan kecocokan antarkomponen",
      batasWaktuPG: 60,         // 60 detik per soal
      batasWaktuEsai: 180,       // 180 detik (3 menit) per soal
      tampilkanSkorBerjalan: false,
      umpanBalikLangsung: false
    },
    hard: {
      label: "HARD",
      deskripsi: "Analisis teknis, urutan perakitan, dan troubleshooting",
      batasWaktuPG: 45,         // 45 detik per soal
      batasWaktuEsai: 120,       // 120 detik (2 menit) per soal
      tampilkanSkorBerjalan: false,
      umpanBalikLangsung: false
    }
  },

  // Sistem Skor dan Target Jumlah Soal per Level
  // Disesuaikan dengan ketersediaan soal per kelas agar skor maksimal realistis & tercapai
  ATURAN_SKOR: {
    poinPerPG: 1000,
    poinPerEsai: 2000,
    targetJumlahPG: 10,
    targetJumlahEsai: 3,
    // Ambang batas kecocokan kelompok kata kunci esai (60% = 0.6)
    ambangKataKunciEsai: 0.6
  },

  // Batas Persentase dan Teks Predikat Kelulusan Kuis
  PREDIKAT_SKOR: [
    { min: 90, teks: "Master Perakit PC", kelasWarna: "predikat-master" },
    { min: 75, teks: "Bagus", kelasWarna: "predikat-bagus" },
    { min: 50, teks: "Cukup Baik", kelasWarna: "predikat-cukup" },
    { min: 0,  teks: "Terus Berlatih", kelasWarna: "predikat-latih" }
  ]
};

// Pastikan CONFIG tersedia di jendela global window
if (typeof window !== "undefined") {
  window.CONFIG = CONFIG;
}

export { CONFIG };
