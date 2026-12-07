// src/games/boni/peta.js
// Peta level 1-5 (simulasi sementara). Tiap level dibuat otomatis dari pengaturan di PETA_LEVEL
// dengan angka acak berbenih (seed) tetap, jadi bentuk peta selalu sama dan mudah diubah:
//  - panjang: panjang peta (kolom)   - celah: jumlah & lebar maksimal jurang (kolom)
//  - tangga: peluang & tinggi anak tangga   - slime/lebah/paku: jumlah rintangan
//  - kotak: jumlah kotak "?"   - hadiah: isi kotak berurutan (diulang jika kurang)
// Jenis hadiah: coin (1 koin), coins (5 koin), diamond (+1000 skor), shield (perisai),
// power (kekuatan super 12 detik), clear (rintangan di depan dipermudah).
// Mau peta buatan sendiri? Isi `tinggi`, `padat`, dst. pada bangunLevel() secara manual.

import { BARIS, T, TILE } from "./konstanta.js";

export const PETA_LEVEL = [
  { no: 1, nama: "Lembah Percobaan", emoji: "🌱", kesulitan: "Mudah", tema: "rumput", bg: 0, salju: null, panjang: 52, seed: 11, nyawa: 5,
    celah: { jumlah: 1, maks: 2 }, tangga: { peluang: 0.35, maks: 1 }, slime: 3, kecSlime: 0.6, lebah: 0, paku: 0, kotak: 6, awan: 2, bonus: true,
    hadiah: ["coin", "coins", "shield", "diamond", "clear", "power"] },
  { no: 2, nama: "Bukit Hijau", emoji: "🌿", kesulitan: "Cukup Mudah", tema: "rumput", bg: 2, salju: null, panjang: 62, seed: 23, nyawa: 4,
    celah: { jumlah: 2, maks: 2 }, tangga: { peluang: 0.4, maks: 1 }, slime: 5, kecSlime: 0.7, lebah: 1, paku: 1, kotak: 6, awan: 2, bonus: true,
    hadiah: ["coins", "shield", "coin", "power", "diamond", "clear"] },
  { no: 3, nama: "Gurun Pasir", emoji: "🏜️", kesulitan: "Sedang", tema: "pasir", bg: 1, salju: null, panjang: 74, seed: 37, nyawa: 4,
    celah: { jumlah: 3, maks: 2 }, tangga: { peluang: 0.45, maks: 2 }, slime: 6, kecSlime: 0.8, lebah: 2, paku: 3, kotak: 7, awan: 3, bonus: true,
    hadiah: ["coin", "shield", "clear", "coins", "power", "diamond", "coin"] },
  { no: 4, nama: "Hutan Rimbun", emoji: "🌲", kesulitan: "Sulit", tema: "rumput", bg: 2, salju: null, panjang: 86, seed: 41, nyawa: 3,
    celah: { jumlah: 4, maks: 3 }, tangga: { peluang: 0.5, maks: 2 }, slime: 8, kecSlime: 0.9, lebah: 3, paku: 4, kotak: 7, awan: 3, bonus: true,
    hadiah: ["clear", "coins", "shield", "diamond", "power", "coin", "clear"] },
  { no: 5, nama: "Puncak Salju", emoji: "❄️", kesulitan: "Sangat Sulit", tema: "salju", bg: 0, salju: null, panjang: 98, seed: 59, nyawa: 3,
    celah: { jumlah: 5, maks: 3 }, tangga: { peluang: 0.55, maks: 2 }, slime: 9, kecSlime: 1.0, lebah: 4, paku: 5, kotak: 8, awan: 4, bonus: true,
    hadiah: ["coin", "shield", "clear", "diamond", "power", "coins", "clear", "shield"] }
];

const TANAMAN = {
  rumput: [124, 125, 128, 106, 105, 129],
  pasir: [127, 127, 124, 128, 129],
  salju: [126, 126, 145, 124, 106]
};

/** Pengacak sederhana dengan hasil tetap untuk seed yang sama. */
function acakBerbenih(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const batasi = (n, a, b) => Math.max(a, Math.min(b, n));

/**
 * Membangun satu level (objek baru setiap dipanggil, jadi aman untuk main ulang).
 * Satuan koordinat: tile. Baris dihitung dari atas (0-13), kolom dari kiri.
 */
export function bangunLevel(cfg) {
  const rnd = acakBerbenih(cfg.seed);
  const kocok = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ---- 1. Bentuk medan: tinggi[kolom] = baris permukaan tanah (99 = jurang) ----
  const tinggi = [];
  let baris = 10;
  let panjangSeg = 0;
  const taruh = (n, r) => { for (let i = 0; i < n; i++) tinggi.push(r); baris = r; panjangSeg = n; };
  taruh(10, 10); // area awal yang datar
  // Jurang disebar merata: tiap jurang punya posisi target; jurang ke-2, 4, ... paling lebar.
  const posisiCelah = Array.from({ length: cfg.celah.jumlah }, (_, i) => Math.round(14 + ((i + 0.5) * (cfg.panjang - 30)) / cfg.celah.jumlah));
  let idxCelah = 0;
  while (tinggi.length < cfg.panjang) {
    const sisaKol = cfg.panjang - tinggi.length;
    if (idxCelah < posisiCelah.length && tinggi.length >= posisiCelah[idxCelah] && panjangSeg >= 5 && sisaKol > 12) {
      const lebar = cfg.celah.maks >= 3 && idxCelah % 2 === 1 ? 3 : 2 + Math.floor(rnd() * (cfg.celah.maks - 1));
      for (let i = 0; i < lebar; i++) tinggi.push(99);
      idxCelah++;
      const arah = lebar >= 3 ? Math.floor(rnd() * 2) : Math.floor(rnd() * 3) - 1; // jurang lebar: tidak naik
      taruh(6 + Math.floor(rnd() * 5), batasi(baris + arah, 7, 10));
      continue;
    }
    let r = baris;
    if (rnd() < cfg.tangga.peluang) {
      const d = 1 + (cfg.tangga.maks > 1 && rnd() < 0.35 ? 1 : 0);
      r = batasi(baris + (rnd() < 0.5 ? -d : d), 7, 10);
    }
    taruh(6 + Math.floor(rnd() * 6), r);
  }
  while (baris < 10) taruh(4, baris + 1); // turun bertahap ke permukaan dasar
  const awalAkhir = tinggi.length;
  taruh(9, 10); // area bendera
  const kolom = tinggi.length;
  const flagKol = awalAkhir + 5;

  const padat = [];
  for (let c = 0; c < kolom;) {
    if (tinggi[c] === 99) { c++; continue; }
    let e = c;
    while (e + 1 < kolom && tinggi[e + 1] === tinggi[c]) e++;
    padat.push({ jenis: "tanah", x: c * T, y: tinggi[c] * T, w: (e - c + 1) * T, h: (BARIS - tinggi[c]) * T });
    c = e + 1;
  }

  // ---- 2. Objek: ditempatkan di kolom datar yang masih kosong ----
  // Dua "peta ruang": bawah = benda di tanah (rintangan, koin), atas = benda di udara (kotak, awan, lebah).
  const ruang = () => {
    const s = new Set();
    return {
      tandai: (c, n, m) => { for (let i = c - m; i < c + n + m; i++) s.add(i); },
      kosong: (c, n, m) => { for (let i = c - m; i < c + n + m; i++) if (s.has(i)) return false; return true; }
    };
  };
  const bawah = ruang();
  const atas = ruang();
  const datar = (c) => tinggi[c] < 99 && [-2, -1, 1, 2].every((d) => tinggi[c + d] === tinggi[c]);
  const kandidat = [];
  for (let c = 12; c < kolom - 12; c++) if (datar(c) && tinggi[c - 3] < 99 && tinggi[c + 3] < 99) kandidat.push(c);
  // Kandidat rintangan: sekitar 3 kolom dari tepi jurang dijaga tetap bebas (area pendaratan aman).
  const kandidatObs = [];
  for (let c = 12; c < kolom - 12; c++) {
    if ([-3, -2, -1, 0, 1, 2, 3].every((d) => tinggi[c + d] < 99) && tinggi[c - 1] === tinggi[c] && tinggi[c + 1] === tinggi[c]) kandidatObs.push(c);
  }

  const koin = [];
  const tambahKoin = (c, r) => koin.push({ x: c * T + 8, y: r * T + 8, w: 20, h: 20 });
  const per = [];
  const item = [];

  // Per + awan tinggi berisi permata (bonus)
  if (cfg.bonus) {
    for (const c of kocok(kandidat)) {
      const ok = c + 8 < kolom - 10 && bawah.kosong(c, 7, 1) && atas.kosong(c + 3, 3, 1) &&
        [1, 2, 3, 4, 5, 6].every((k) => tinggi[c + k] < 99 && tinggi[c + k] >= tinggi[c] - 1);
      if (!ok) continue;
      const r = tinggi[c];
      per.push({ x: c * T + 4, y: r * T - 26, w: 28, h: 26, t: 0 });
      padat.push({ jenis: "awan", x: (c + 3) * T, y: (r - 5) * T + 6, w: 3 * T, h: 14 });
      for (let i = 0; i < 3; i++) tambahKoin(c + 3 + i, r - 6);
      item.push({ jenis: "permata", x: (c + 4) * T + 6, y: (r - 5) * T - 20, w: 24, h: 24 });
      bawah.tandai(c, 7, 1);
      atas.tandai(c + 3, 3, 1);
      break;
    }
  }

  // Kotak "?" tersebar merata
  const kotak = [];
  const bentang = kolom - 24;
  for (let i = 0; i < cfg.kotak; i++) {
    const tujuan = Math.round(12 + ((i + 0.5) * bentang) / cfg.kotak);
    let dipilih = -1;
    for (let d = 0; d <= 6 && dipilih < 0; d++) {
      for (const s of d === 0 ? [0] : [d, -d]) {
        const c = tujuan + s;
        if (c >= 11 && c < kolom - 10 && tinggi[c] < 99 && tinggi[c - 1] === tinggi[c] && tinggi[c + 1] === tinggi[c] && atas.kosong(c, 1, 1)) { dipilih = c; break; }
      }
    }
    if (dipilih < 0) continue;
    atas.tandai(dipilih, 1, 1);
    kotak.push({ jenis: "kotak", x: dipilih * T, y: (tinggi[dipilih] - 3) * T, w: T, h: T, dipakai: false, pantul: 0 });
  }
  kotak.sort((a, b) => a.x - b.x).forEach((k, i) => { k.indeks = i; k.hadiah = cfg.hadiah[i % cfg.hadiah.length]; padat.push(k); });

  // Rintangan di tanah: slime dan paku
  const musuh = [];
  const bahaya = [];
  let n = 0;
  for (const c of kocok(kandidatObs)) {
    if (n >= cfg.paku) break;
    if (!bawah.kosong(c, 1, 1)) continue;
    bahaya.push({ x: c * T + 5, y: tinggi[c] * T - 14, w: T - 10, h: 14 });
    bawah.tandai(c, 1, 1);
    n++;
  }
  n = 0;
  for (const c of kocok(kandidatObs)) {
    if (n >= cfg.slime) break;
    if (!bawah.kosong(c, 1, 1)) continue;
    musuh.push({ x: c * T + 5, y: tinggi[c] * T - 22, w: 26, h: 22, vx: -cfg.kecSlime, mati: 0 });
    bawah.tandai(c, 1, 1);
    n++;
  }
  // Lebah terbang (terbang bolak-balik sejauh 3 tile)
  n = 0;
  for (const c of kocok(kandidatObs)) {
    if (n >= cfg.lebah) break;
    if (!atas.kosong(c, 1, 2)) continue;
    const y0 = (tinggi[c] - (cfg.no <= 2 ? 5 : 4)) * T;
    musuh.push({ x: c * T, y: y0, w: 26, h: 22, vx: 0.7 + cfg.no * 0.05, mati: 0, terbang: { x0: c * T, y0, jarak: 3 * T } });
    atas.tandai(c, 1, 2);
    n++;
  }

  // Awan pijakan satu arah (dengan koin di atasnya)
  let nAwan = 0;
  for (const c of kocok(kandidat)) {
    if (nAwan >= cfg.awan) break;
    if (!atas.kosong(c, 3, 1) || !(tinggi[c + 1] < 99 && tinggi[c + 2] < 99)) continue;
    const r = tinggi[c];
    padat.push({ jenis: "awan", x: c * T, y: (r - 3) * T + 6, w: 3 * T, h: 14 });
    for (let i = 0; i < 3; i++) tambahKoin(c + i, r - 4);
    atas.tandai(c, 3, 1);
    nAwan++;
  }

  // Koin di tanah dan koin di atas jurang
  n = 0;
  for (const c of kocok(kandidat)) {
    if (n >= Math.round(kolom / 10)) break;
    if (!bawah.kosong(c, 3, 0) || tinggi[c + 2] !== tinggi[c]) continue;
    for (let i = 0; i < 3; i++) tambahKoin(c + i, tinggi[c] - 1);
    bawah.tandai(c, 3, 0);
    n++;
  }
  for (let c = 1; c < kolom; c++) {
    if (tinggi[c] !== 99 || tinggi[c - 1] === 99) continue;
    let e = c;
    while (e + 1 < kolom && tinggi[e + 1] === 99) e++;
    const r = Math.min(tinggi[c - 1], tinggi[e + 1] ?? 10) - 3;
    for (let k = c; k <= e; k++) tambahKoin(k, r);
    c = e;
  }

  // ---- 3. Hiasan di belakang tanah ----
  const dekor = [{ i: 88, x: 2 * T, y: (tinggi[2] - 1) * T }]; // papan petunjuk arah kanan
  const tema = cfg.tema;
  let nPohon = 0;
  for (const c of kocok(kandidat)) {
    if (nPohon >= Math.round(kolom / 28)) break;
    if (!atas.kosong(c, 1, 3) || !bawah.kosong(c, 1, 2)) continue;
    const b = tinggi[c];
    dekor.push({ i: TILE.batang[0], x: c * T, y: (b - 1) * T }, { i: TILE.batang[1], x: c * T, y: (b - 2) * T }, { i: TILE.batang[1], x: c * T, y: (b - 3) * T });
    TILE.daun.forEach((baris3, dr) => baris3.forEach((idx, dc) => dekor.push({ i: idx, x: (c - 1 + dc) * T, y: (b - 6 + dr) * T })));
    atas.tandai(c, 1, 3);
    nPohon++;
  }
  const daftarTanaman = TANAMAN[tema] || TANAMAN.rumput;
  for (let c = 5; c < kolom - 4; c++) {
    if (tinggi[c] >= 99 || !bawah.kosong(c, 1, 0) || rnd() > 0.2) continue;
    dekor.push({ i: daftarTanaman[Math.floor(rnd() * daftarTanaman.length)], x: c * T, y: (tinggi[c] - 1) * T });
  }
  for (let k = 1; k <= 4; k++) dekor.push({ i: TILE.tiang, x: flagKol * T, y: (tinggi[flagKol] - k) * T });
  dekor.push({ i: TILE.bendera, x: flagKol * T, y: (tinggi[flagKol] - 5) * T });

  // ---- 4. Titik periksa di sekitar tengah peta ----
  let cek = 10;
  const urut = kandidat.slice().sort((a, b) => Math.abs(a - kolom / 2) - Math.abs(b - kolom / 2));
  const bebas = urut.find((c) => bawah.kosong(c, 1, 2));
  if (bebas !== undefined) cek = bebas; else if (urut.length) cek = urut[0];

  return {
    cfg, kolom, tinggi, padat, koin, musuh, bahaya, per, item, dekor, flagKol,
    titikPeriksaX: cek * T + 4, jumlahKotak: kotak.length,
    tema: cfg.tema, salju: cfg.salju, bg: cfg.bg
  };
}
