// src/games/misi.js
// Misi harian: 3 misi baru setiap hari (acak tetap per tanggal), hadiah bintang saat selesai.

import { escapeHtml } from "../utils/html.js";
import { ikonInline } from "../ui/icons.js";

export const DAFTAR_GAME = ["boni", "rakit", "urutan", "kartu", "detektif", "kilat"];

export const NAMA_GAME = {
  rakit: "Rakit PC Virtual",
  urutan: "Susun Urutan Langkah",
  kartu: "Pasangkan Kartu",
  detektif: "Detektif Error",
  kilat: "Kilat Benar/Salah",
  boni: "Boni Run"
};

// Kumpulan misi yang mungkin muncul
const POOL = [
  { id: "main3", tipe: "main", target: 3, hadiah: 3, teks: "Mainkan 3 game apa saja" },
  { id: "beda2", tipe: "beda", target: 2, hadiah: 3, teks: "Mainkan 2 game yang berbeda" },
  { id: "bintang5", tipe: "bintang", target: 5, hadiah: 3, teks: "Kumpulkan 5 bintang dari game" },
  { id: "sempurna", tipe: "sempurna", target: 1, hadiah: 4, teks: "Raih 3 bintang di salah satu game" },
  { id: "g-rakit", tipe: "game", game: "rakit", target: 1, hadiah: 3, teks: "Selesaikan Rakit PC Virtual" },
  { id: "g-urutan", tipe: "game", game: "urutan", target: 1, hadiah: 3, teks: "Selesaikan Susun Urutan Langkah" },
  { id: "g-kartu", tipe: "game", game: "kartu", target: 1, hadiah: 3, teks: "Selesaikan Pasangkan Kartu" },
  { id: "g-detektif", tipe: "game", game: "detektif", target: 1, hadiah: 3, teks: "Selesaikan Detektif Error" },
  { id: "g-kilat", tipe: "game", game: "kilat", target: 1, hadiah: 3, teks: "Selesaikan Kilat Benar/Salah" },
  { id: "g-boni", tipe: "game", game: "boni", target: 1, hadiah: 4, teks: "Selesaikan satu level Boni Run" }
];

export const BONUS_SEMUA_MISI = 5;

export function hariIni(tanggal) {
  const d = tanggal || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

export function hariKemarin() {
  return hariIni(new Date(Date.now() - 86400000));
}

// Pengacak sederhana yang hasilnya tetap untuk benih yang sama
function acakBerbenih(benihTeks) {
  let h = 1779033703 ^ benihTeks.length;
  for (let i = 0; i < benihTeks.length; i++) {
    h = Math.imul(h ^ benihTeks.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buatMisi(tanggal) {
  const rnd = acakBerbenih(tanggal);
  const kandidat = POOL.slice();
  const dipilih = [];
  // Selalu ada 1 misi "umum" (main/beda/bintang/sempurna) + 2 misi lain
  const umum = kandidat.filter((m) => m.tipe !== "game");
  dipilih.push(umum[Math.floor(rnd() * umum.length)]);
  const sisa = kandidat.filter((m) => !dipilih.includes(m));
  while (dipilih.length < 3) {
    const i = Math.floor(rnd() * sisa.length);
    dipilih.push(sisa.splice(i, 1)[0]);
  }
  return dipilih.map((m) => ({ ...m, progres: 0, selesai: false, dilihat: [] }));
}

/** Pastikan misi hari ini ada; buat baru jika tanggal sudah berganti. */
export function pastikanMisi(g) {
  const h = hariIni();
  if (!g.misi || g.misi.tanggal !== h || !Array.isArray(g.misi.daftar) || g.misi.daftar.length === 0) {
    g.misi = { tanggal: h, daftar: buatMisi(h), bonusSemua: false };
  }
  return g.misi;
}

/**
 * Catat satu ronde game ke misi. Mengembalikan { selesai:[misi], bonus:number }.
 */
export function catatMisi(g, { game, bintang }) {
  const misi = pastikanMisi(g);
  const selesai = [];
  let bonus = 0;
  misi.daftar.forEach((m) => {
    if (m.selesai) return;
    if (m.tipe === "main") m.progres += 1;
    else if (m.tipe === "game" && m.game === game) m.progres += 1;
    else if (m.tipe === "beda") {
      if (!m.dilihat.includes(game)) m.dilihat.push(game);
      m.progres = m.dilihat.length;
    } else if (m.tipe === "bintang") m.progres += bintang;
    else if (m.tipe === "sempurna" && bintang >= 3) m.progres += 1;

    if (m.progres >= m.target) {
      m.progres = m.target;
      m.selesai = true;
      bonus += m.hadiah;
      selesai.push(m);
    }
  });
  if (!misi.bonusSemua && misi.daftar.every((m) => m.selesai)) {
    misi.bonusSemua = true;
    g.misiTuntasHitung = (g.misiTuntasHitung || 0) + 1;
    bonus += BONUS_SEMUA_MISI;
  }
  return { selesai, bonus };
}

export function htmlMisi(g) {
  const misi = pastikanMisi(g);
  const baris = misi.daftar
    .map((m) => {
      const persen = Math.round((m.progres / m.target) * 100);
      return `
        <div class="gm-misi ${m.selesai ? "selesai" : ""}">
          <div class="gm-misi-teks">
            <span>${m.selesai ? ikonInline("checkCircle", "ik-hijau") : ikonInline("target", "ik-ungu")} ${escapeHtml(m.teks)}</span>
            <b>+${m.hadiah} ${ikonInline("star", "ik-emas")}</b>
          </div>
          <div class="gm-progres" role="progressbar" aria-valuemin="0" aria-valuemax="${m.target}" aria-valuenow="${m.progres}"><i style="width:${persen}%"></i></div>
          <small>${m.progres}/${m.target}</small>
        </div>`;
    })
    .join("");
  const semua = misi.daftar.every((m) => m.selesai);
  return `
    <div class="gm-misi-daftar">${baris}</div>
    <p class="gm-catatan">${semua ? `Semua misi hari ini tuntas! Bonus +${BONUS_SEMUA_MISI} bintang sudah diterima.` : `Selesaikan ketiganya untuk bonus +${BONUS_SEMUA_MISI} bintang. Misi baru muncul besok.`}</p>`;
}
