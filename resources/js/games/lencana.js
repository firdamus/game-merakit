// src/games/lencana.js
// Lencana (badge) pencapaian. Setiap lencana punya aturan cek berdasarkan data game pemain.

import { SVG_ICONS } from "../ui/icons.js";
import { escapeHtml } from "../utils/html.js";
import { DAFTAR_GAME } from "./misi.js";

const PETA_TUNTAS = (g) => !!g.boni && [1, 2, 3, 4, 5].every((n) => (g.boni.bintang[n] || 0) > 0);
const total = (g, kunci) => DAFTAR_GAME.reduce((n, id) => n + ((g.stat[id] && g.stat[id][kunci]) || 0), 0);

export const LENCANA = [
  { id: "pertama", nama: "Langkah Pertama", ikon: "gamepad", syarat: "Mainkan game apa saja sampai selesai", cek: (g) => total(g, "main") >= 1 },
  { id: "serba", nama: "Serba Bisa", ikon: "puzzle", syarat: "Mainkan semua game", cek: (g) => DAFTAR_GAME.every((id) => g.stat[id].main > 0) },
  { id: "rakit", nama: "Perakit Handal", ikon: "cpu", syarat: "Raih 3 bintang di Rakit PC Virtual", cek: (g) => g.stat.rakit.sempurna >= 1 },
  { id: "urutan", nama: "Penyusun Rapi", ikon: "listOrder", syarat: "Raih 3 bintang di Susun Urutan Langkah", cek: (g) => g.stat.urutan.sempurna >= 1 },
  { id: "kartu", nama: "Ingatan Baja", ikon: "cards", syarat: "Raih 3 bintang di Pasangkan Kartu", cek: (g) => g.stat.kartu.sempurna >= 1 },
  { id: "detektif", nama: "Detektif Jitu", ikon: "search", syarat: "Raih 3 bintang di Detektif Error", cek: (g) => g.stat.detektif.sempurna >= 1 },
  { id: "kilat", nama: "Kilat Super", ikon: "bolt", syarat: "Raih 3 bintang di Kilat Benar/Salah", cek: (g) => g.stat.kilat.sempurna >= 1 },
  { id: "boni", nama: "Pelari Cerdas", ikon: "gamepad", syarat: "Raih 3 bintang di salah satu level Boni Run", cek: (g) => g.stat.boni.sempurna >= 1 },
  { id: "peta", nama: "Penakluk Peta", ikon: "trophy", syarat: "Selesaikan kelima level Boni Run", cek: (g) => PETA_TUNTAS(g) },
  { id: "kolektor", nama: "Kolektor Bintang", ikon: "star", syarat: "Kumpulkan 30 bintang", cek: (g) => g.bintang >= 30 },
  { id: "master", nama: "Master Bintang", ikon: "medal", syarat: "Kumpulkan 100 bintang", cek: (g) => g.bintang >= 100 },
  { id: "rajin", nama: "Rajin Berlatih", ikon: "flame", syarat: "Main 3 hari berturut-turut", cek: (g) => g.hari.beruntun >= 3 },
  { id: "tuntas", nama: "Misi Tuntas", ikon: "checkCircle", syarat: "Selesaikan ketiga misi harian dalam satu hari", cek: (g) => (g.misiTuntasHitung || 0) >= 1 }
];

/** Buka lencana yang syaratnya sudah terpenuhi. Mengembalikan daftar lencana BARU. */
export function evaluasiLencana(g) {
  const baru = [];
  LENCANA.forEach((l) => {
    if (!g.lencana[l.id] && l.cek(g)) {
      g.lencana[l.id] = hariTeks();
      baru.push(l);
    }
  });
  return baru;
}

function hariTeks() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

export function htmlLencana(g) {
  const dibuka = LENCANA.filter((l) => g.lencana[l.id]).length;
  const sel = LENCANA.map((l) => {
    const buka = !!g.lencana[l.id];
    return `
      <button class="gm-lencana ${buka ? "terbuka" : "terkunci"}" data-lencana="${l.id}" aria-label="${escapeHtml(l.nama)}: ${escapeHtml(l.syarat)}">
        <span class="gm-lencana-ikon">${buka ? SVG_ICONS[l.ikon] : SVG_ICONS.lock}</span>
        <span class="gm-lencana-nama">${escapeHtml(l.nama)}</span>
      </button>`;
  }).join("");
  return `<p class="gm-catatan" style="margin-top:0">${dibuka} dari ${LENCANA.length} lencana terbuka. Ketuk lencana untuk melihat syaratnya.</p><div class="gm-lencana-grid">${sel}</div>`;
}
