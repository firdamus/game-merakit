// src/games/index.js
// Pintu masuk fitur Game: menu hub (game, misi harian, lencana) dan router sub-halaman.
// Rute: #/game  |  #/game/rakit  #/game/urutan  #/game/kartu  #/game/detektif  #/game/kilat

import { SVG_ICONS } from "../ui/icons.js";
import { escapeHtml } from "../utils/html.js";
import { bintangTeks } from "./ui.js";
import { ambilGame, infoTingkat } from "./state.js";
import { htmlMisi } from "./misi.js";
import { htmlLencana, LENCANA } from "./lencana.js";
import * as rakit from "./rakit-virtual.js";
import * as urutan from "./susun-langkah.js";
import * as kartu from "./kartu-pasangan.js";
import * as detektif from "./detektif-error.js";
import * as kilat from "./kilat.js";

const GAME = [rakit, urutan, kartu, detektif, kilat];
const PETA = Object.fromEntries(GAME.map((m) => [m.INFO.id, m]));

/** Hentikan timer/aksi game yang sedang berjalan (dipanggil saat pindah halaman). */
export function hentikanGame() {
  GAME.forEach((m) => m.hentikan());
  document.querySelectorAll(".gm-hantu").forEach((el) => el.remove());
}

export function renderGame(kontainer, rute, ctx) {
  hentikanGame();
  const modul = PETA[rute.subHalaman];
  if (modul) {
    modul.render(kontainer, ctx);
    return;
  }
  renderHub(kontainer, ctx);
}

function renderHub(kontainer, ctx) {
  const g = ambilGame(ctx.data());
  const tingkat = infoTingkat(g.bintang);

  const kartuGame = GAME.map((m) => {
    const i = m.INFO;
    const s = g.stat[i.id];
    return `
      <a href="#/game/${i.id}" class="gm-kartu warna-${i.warna}">
        <span class="gm-kartu-ikon">${SVG_ICONS[i.ikon] || ""}</span>
        <span class="gm-kartu-teks">
          <strong>${escapeHtml(i.judul)}</strong>
          <small>${escapeHtml(i.deskripsi)}</small>
          <em>${s.main ? `Terbaik <span class="gm-bintang-kecil">${bintangTeks(s.terbaik)}</span> · ${s.main}x main` : "Belum dimainkan"}</em>
        </span>
        <span class="gm-kartu-panah" aria-hidden="true">›</span>
      </a>`;
  }).join("");

  kontainer.innerHTML = `
    <section class="gm-hero">
      <div class="gm-hero-atas">
        <span class="gm-hero-ikon">${SVG_ICONS.gamepad}</span>
        <div>
          <h1 class="gm-judul" style="margin:0">Zona Game</h1>
          <p class="gm-sub" style="margin:0">Main, kumpulkan bintang, buka lencana!</p>
        </div>
      </div>
      <div class="gm-hero-stat">
        <div><span>${SVG_ICONS.star}</span><b>${g.bintang.toLocaleString("id-ID")}</b><small>Bintang</small></div>
        <div><span>${SVG_ICONS.medal}</span><b>${tingkat.nama}</b><small>Tingkat</small></div>
        <div><span>${SVG_ICONS.flame}</span><b>${g.hari.beruntun}</b><small>Hari beruntun</small></div>
      </div>
      <div class="gm-progres" aria-label="Kemajuan tingkat"><i style="width:${tingkat.persen}%"></i></div>
      <small class="gm-hero-info">${tingkat.berikut ? `${tingkat.perluLagi} ⭐ lagi menuju <b>${tingkat.berikut.nama}</b>` : "Tingkat tertinggi tercapai!"}</small>
    </section>

    <h2 class="judul-bagian">Pilih Game</h2>
    <div class="gm-daftar-game">${kartuGame}</div>

    <h2 class="judul-bagian">Misi Hari Ini</h2>
    ${htmlMisi(g)}

    <h2 class="judul-bagian">Lencana</h2>
    ${htmlLencana(g)}
  `;

  kontainer.querySelectorAll("[data-lencana]").forEach((b) => {
    b.addEventListener("click", () => {
      const l = LENCANA.find((x) => x.id === b.dataset.lencana);
      if (!l) return;
      ctx.toast(g.lencana[l.id] ? `🎖️ ${l.nama}: ${l.syarat}` : `🔒 ${l.nama}: ${l.syarat}`);
    });
  });
}
