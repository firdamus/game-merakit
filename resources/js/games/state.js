// src/games/state.js
// Penyimpanan data mini game di dalam data pemain (dataPemain.game).
// Dipisah dari skor kuis supaya papan peringkat kuis tidak terpengaruh.

import { DAFTAR_GAME, catatMisi, hariIni, hariKemarin, pastikanMisi } from "./misi.js";
import { evaluasiLencana } from "./lencana.js";

export const TINGKAT = [
  { min: 0, nama: "Teknisi Pemula" },
  { min: 20, nama: "Teknisi Junior" },
  { min: 60, nama: "Teknisi Handal" },
  { min: 120, nama: "Teknisi Senior" },
  { min: 250, nama: "Master Perakit" }
];

/** Ambil (dan lengkapi jika perlu) data game milik pemain. */
export function ambilGame(data) {
  if (!data.game || typeof data.game !== "object") data.game = {};
  const g = data.game;
  if (typeof g.bintang !== "number") g.bintang = 0;
  if (!g.stat || typeof g.stat !== "object") g.stat = {};
  DAFTAR_GAME.forEach((id) => {
    const s = g.stat[id] || (g.stat[id] = {});
    if (typeof s.main !== "number") s.main = 0;
    if (typeof s.terbaik !== "number") s.terbaik = 0;
    if (typeof s.sempurna !== "number") s.sempurna = 0;
  });
  // Kemajuan Boni Run: level tertinggi yang terbuka dan bintang per level
  if (!g.boni || typeof g.boni !== "object") g.boni = {};
  if (!Number.isInteger(g.boni.buka) || g.boni.buka < 1) g.boni.buka = 1;
  if (g.boni.buka > 5) g.boni.buka = 5;
  if (!g.boni.bintang || typeof g.boni.bintang !== "object") g.boni.bintang = {};
  if (!g.hari || typeof g.hari !== "object") g.hari = { terakhir: "", beruntun: 0 };
  if (!g.lencana || typeof g.lencana !== "object") g.lencana = {};
  pastikanMisi(g);
  return g;
}

export function infoTingkat(bintang) {
  let idx = 0;
  TINGKAT.forEach((t, i) => { if (bintang >= t.min) idx = i; });
  const sekarang = TINGKAT[idx];
  const berikut = TINGKAT[idx + 1] || null;
  const persen = berikut ? Math.round(((bintang - sekarang.min) / (berikut.min - sekarang.min)) * 100) : 100;
  return { nama: sekarang.nama, berikut, persen, perluLagi: berikut ? berikut.min - bintang : 0 };
}

function perbaruiBeruntun(g) {
  const h = hariIni();
  if (g.hari.terakhir === h) return;
  g.hari.beruntun = g.hari.terakhir === hariKemarin() ? g.hari.beruntun + 1 : 1;
  g.hari.terakhir = h;
}

/**
 * Catat hasil satu ronde. Dipanggil game saat ronde selesai.
 * @returns {{bintangDapat:number, bonus:number, lencanaBaru:Array, misiSelesai:Array}}
 */
export function catatHasil(ctx, { game, bintang }) {
  const g = ambilGame(ctx.data());
  perbaruiBeruntun(g);

  const s = g.stat[game];
  s.main += 1;
  if (bintang > s.terbaik) s.terbaik = bintang;
  if (bintang >= 3) s.sempurna += 1;
  g.bintang += bintang;

  const misi = catatMisi(g, { game, bintang });
  g.bintang += misi.bonus;

  const lencanaBaru = evaluasiLencana(g);
  ctx.simpan();

  if (lencanaBaru.length) ctx.toast("Lencana baru terbuka: " + lencanaBaru.map((l) => l.nama).join(", "));
  return { bintangDapat: bintang, bonus: misi.bonus, lencanaBaru, misiSelesai: misi.selesai };
}
