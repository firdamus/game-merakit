// src/games/boni/soal.js
// Menyiapkan soal untuk satu level sesuai jenjang dan kelas pemain.
// Sumber: (1) soal khusus Boni Run (data/game/boni.js) dan (2) bank soal kuis (window.SOAL) yang disaring kelas.
// Level 1-2 memakai tingkat easy, level 3-4 normal, level 5 hard. Dua level yang berbagi tingkat
// mendapat soal kuis yang berbeda (genap/ganjil), jadi tiap level punya pertanyaan berbeda.

import { BONI } from "../../data/game/boni.js";
import { acak } from "../ui.js";

const TINGKAT = { 1: "easy", 2: "easy", 3: "normal", 4: "normal", 5: "hard" };
const BERGANTUNG_GAMBAR = /\b(gambar|foto|ilustrasi|diagram|tabel)\b/i;

function cocokKelas(item, kelas) {
  return !item.kelas || item.kelas.length === 0 || item.kelas.includes(kelas);
}

/** Ubah ke bentuk seragam dan acak urutan pilihan. */
function susun(teks, pilihan, benarAsli, penjelasan) {
  const urut = acak(pilihan.map((p, i) => ({ p, benar: i === benarAsli })));
  return {
    teks: String(teks),
    pilihan: urut.map((x) => String(x.p)),
    benar: urut.findIndex((x) => x.benar),
    penjelasan: String(penjelasan || "")
  };
}

function soalKhusus(jenjang, level, kelas) {
  const daftar = (BONI[jenjang] && BONI[jenjang][level]) || [];
  return daftar
    .filter(([, , , , kls]) => cocokKelas({ kelas: kls }, kelas))
    .map(([teks, pilihan, benar, penjelasan]) => ({ teks, pilihan, benar, penjelasan }));
}

function soalKuis(jenjang, level, kelas) {
  const bank = typeof window !== "undefined" && window.SOAL && window.SOAL[jenjang];
  const pg = (bank && bank[TINGKAT[level]] && bank[TINGKAT[level]].pg) || [];
  const layak = pg
    .filter((q) => q && Array.isArray(q.pilihan) && q.pilihan.length >= 2 && Number.isInteger(q.jawaban) && q.jawaban < q.pilihan.length)
    .filter((q) => cocokKelas(q, kelas) && !BERGANTUNG_GAMBAR.test(q.teks || ""))
    .sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const sisa = level % 2 === 0 ? 1 : 0; // level genap = indeks ganjil, level ganjil = indeks genap
  const bagian = level <= 4 ? layak.filter((_, i) => i % 2 === sisa) : layak; // level 5 memakai seluruh tingkat hard
  return bagian.map((q) => ({ teks: q.teks, pilihan: q.pilihan, benar: q.jawaban, penjelasan: q.penjelasan }));
}

const CADANGAN = {
  teks: "Komponen yang sering disebut otak komputer adalah...",
  pilihan: ["CPU (prosesor)", "Casing", "Kabel power", "Speaker"],
  benar: 0,
  penjelasan: "CPU memproses instruksi dan perhitungan."
};

/**
 * @param {{jenjang:string,kelas:number}} profil
 * @param {number} level 1-5
 * @param {number} jumlah banyaknya kotak "?" pada level
 * @returns {Array<{teks:string,pilihan:string[],benar:number,penjelasan:string}>} tepat `jumlah` soal
 */
export function siapkanSoal(profil, level, jumlah) {
  const jenjang = ["smp", "sma", "smk"].includes(profil && profil.jenjang) ? profil.jenjang : "smp";
  const kelas = Number(profil && profil.kelas);
  const lihat = new Set();
  const gabung = [...soalKhusus(jenjang, level, kelas), ...soalKuis(jenjang, level, kelas)].filter((q) => {
    if (lihat.has(q.teks)) return false;
    lihat.add(q.teks);
    return true;
  });
  let pool = acak(gabung);
  if (pool.length === 0) pool = [CADANGAN];
  const hasil = [];
  while (hasil.length < jumlah) {
    // Jika soal kurang dari jumlah kotak, ulangi dengan urutan diacak lagi (tidak pernah kosong).
    (hasil.length === 0 ? pool : acak(pool)).forEach((q) => { if (hasil.length < jumlah) hasil.push(q); });
  }
  return hasil.map((q) => susun(q.teks, q.pilihan, q.benar, q.penjelasan));
}
