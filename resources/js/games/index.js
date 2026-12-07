// src/games/index.js
// Pintu masuk fitur Game: menu hub (game, misi harian, lencana) dan router sub-halaman.
// Rute: #/game  |  #/game/rakit  #/game/urutan  #/game/kartu  #/game/detektif  #/game/kilat  #/game/boni

import { SVG_ICONS, ikonInline } from "../ui/icons.js";
import { ILUSTRASI_GAME } from "../ui/ilustrasi-game.js";
import { escapeHtml } from "../utils/html.js";
import { bintangTeks } from "./ui.js";
import { ambilGame, infoTingkat } from "./state.js";
import { htmlMisi } from "./misi.js";
import { htmlLencana, LENCANA } from "./lencana.js";
import { mulaiMusikGame, hentikanMusikGame } from "./musik.js";
import * as boni from "./boni-run.js";
import * as rakit from "./rakit-virtual.js";
import * as urutan from "./susun-langkah.js";
import * as kartu from "./kartu-pasangan.js";
import * as detektif from "./detektif-error.js";
import * as kilat from "./kilat.js";

// Boni Run ditempatkan paling atas sebagai mini game unggulan
const GAME = [boni, rakit, urutan, kartu, detektif, kilat];
const PETA = Object.fromEntries(GAME.map((m) => [m.INFO.id, m]));

/** Hentikan timer/aksi & backsound mini game (dipanggil saat pindah halaman). */
export function hentikanGame(ctx) {
  GAME.forEach((m) => m.hentikan());
  hentikanMusikGame();
  if (ctx && typeof ctx.lanjutMusikUtama === "function") {
    ctx.lanjutMusikUtama("game");
  }
  document.querySelectorAll(".gm-hantu").forEach((el) => el.remove());
}

export function renderGame(kontainer, rute, ctx) {
  hentikanGame(ctx);
  const modul = PETA[rute.subHalaman];
  if (modul) {
    // Matikan backsound utama dan beralih ke backsound khas mini game ini
    if (ctx && typeof ctx.jedaMusikUtama === "function") {
      ctx.jedaMusikUtama("game");
    }
    mulaiMusikGame(modul.INFO.id, () => (ctx && typeof ctx.volumeMusik === "function" ? ctx.volumeMusik() : 0.6));
    modul.render(kontainer, ctx);
    return;
  }
  renderHub(kontainer, ctx);
}

function renderHub(kontainer, ctx) {
  const g = ambilGame(ctx.data());
  const tingkat = infoTingkat(g.bintang);

  const labelKategori = {
    boni: "Petualangan · 5 Level",
    rakit: "Simulasi Hardware",
    urutan: "Urutan Praktikum",
    kartu: "Cocokkan Fungsi",
    detektif: "Troubleshooting",
    kilat: "Tantangan Cepat",
  };

  const kartuGame = GAME.map((m) => {
    const i = m.INFO;
    const s = g.stat[i.id];
    const unggulan = i.id === "boni";
    const ilustrasi = ILUSTRASI_GAME[i.id] || "";
    const infoBoni = unggulan ? ` · Level ${g.boni?.buka || 1}/5 terbuka` : "";
    return `
      <a href="#/game/${i.id}" class="gm-kartu gm-kartu-visual warna-${i.warna}${unggulan ? " gm-kartu-unggulan" : ""}">
        <div class="gm-kartu-gambar">
          ${ilustrasi}
          <span class="gm-kartu-tag">${unggulan ? "★ GAME UTAMA" : escapeHtml(labelKategori[i.id] || "Mini Game")}</span>
          <span class="gm-kartu-ikon gm-kartu-ikon-melayang">${SVG_ICONS[i.ikon] || ""}</span>
        </div>
        <div class="gm-kartu-isi">
          <div class="gm-kartu-teks">
            <span class="gm-kartu-judul-baris">
              <strong>${escapeHtml(i.judul)}</strong>
              ${unggulan ? `<span class="gm-badge-unggulan">5 LEVEL</span>` : ""}
            </span>
            <small>${escapeHtml(i.deskripsi)}</small>
          </div>
          <div class="gm-kartu-bawah">
            <em class="gm-kartu-stat">${s.main ? `Terbaik <span class="gm-bintang-kecil">${bintangTeks(s.terbaik)}</span> · ${s.main}x main${infoBoni}` : `Belum dimainkan${infoBoni}`}</em>
            <span class="gm-kartu-main">Main ▶</span>
          </div>
        </div>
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
      <small class="gm-hero-info">${tingkat.berikut ? `${tingkat.perluLagi} ${ikonInline("star", "ik-emas")} lagi menuju <b>${tingkat.berikut.nama}</b>` : "Tingkat tertinggi tercapai!"}</small>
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
      ctx.toast(g.lencana[l.id] ? `Lencana terbuka — ${l.nama}: ${l.syarat}` : `Terkunci — ${l.nama}: ${l.syarat}`);
    });
  });
}
