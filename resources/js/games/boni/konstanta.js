// src/games/boni/konstanta.js
// Ukuran, fisika, dan nomor tile/sprite untuk game Boni Run.
// Tile asli 18px digambar 2x (36px). Kanvas berbentuk potret 360x504 (10 x 14 tile).

export const T = 36;
export const W = 360;
export const H = 504;
export const BARIS = 14; // H / T
// Lebar tampilan dunia (satuan logis) menyesuaikan layar: tidak kurang dari LEBAR_MIN, tidak lebih dari LEBAR_MAKS.
// Tinggi dunia tetap H (14 tile); jika layar lebih tinggi dari itu, sisanya jadi langit di bagian atas.
export const LEBAR_MIN = 320;
export const LEBAR_MAKS = 1280;
export const STEP = 1000 / 60;

export const PEMAIN = { w: 22, h: 30 };
export const FISIKA = { gravitasi: 0.62, lompat: -12.4, potong: -4.5, akselerasi: 0.55, maks: 2.9, gesek: 0.75, jatuhMaks: 13, per: -17 };
export const DURASI_POWER = 720; // 12 detik pada 60 fps

/** Nomor tile pada tilemap.png (baris * 20 + kolom). Set tanah: +0 tunggal, +1 kiri, +2 tengah, +3 kanan. */
export const TILE = {
  tanah: {
    rumput: { tutup: 0, buka: 20 },
    pasir: { tutup: 40, buka: 60 },
    salju: { tutup: 80, buka: 100 }
  },
  isi: { buka: 120, tutup: 140 },
  kotak: 9, kosong: 29, koin: [151, 152], permata: 67, jantung: 44, bendera: 111, tiang: 131,
  angka0: 160, kali: 158, awan: [153, 154, 155], per: [107, 108], paku: 68,
  batang: [136, 116], daun: [[17, 18, 19], [37, 38, 39], [77, 78, 79]]
};
/** Nomor sprite pada characters.png (baris * 9 + kolom). */
export const KARAKTER = { pemain: [0, 1], slime: [18, 19], lebah: [24, 25] };
