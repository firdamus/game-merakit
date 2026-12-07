// src/ui/kartu-profil.js
// Kartu profil pemain bergaya "kartu teknisi": identitas, pangkat, statistik kuis,
// keahlian per game, dan lencana. Dibuka dengan mengetuk avatar/nama di bar atas.
// Semua angka dihitung dari data pemain yang sudah ada (tidak ada data baru selain noTeknisi).

import { SVG_ICONS } from "./icons.js";
import { ambilAvatarSvg } from "./avatars.js";
import { escapeHtml } from "../utils/html.js";
import { ambilGame, infoTingkat, TINGKAT } from "../games/state.js";
import { htmlLencana } from "../games/lencana.js";
import * as boni from "../games/boni-run.js";
import * as rakit from "../games/rakit-virtual.js";
import * as urutan from "../games/susun-langkah.js";
import * as kartu from "../games/kartu-pasangan.js";
import * as detektif from "../games/detektif-error.js";
import * as kilat from "../games/kilat.js";

const LABEL_JENJANG = { smp: "SMP", sma: "SMA/MA", smk: "SMK (TKJ)" };
const DAFTAR_INFO = [boni, rakit, urutan, kartu, detektif, kilat].map((m) => m.INFO);
const angka = (n) => (Number(n) || 0).toLocaleString("id-ID");

function bintangHtml(n, maks = 3) {
  let s = "";
  for (let i = 0; i < maks; i++) s += `<b class="${i < n ? "on" : ""}" aria-hidden="true">★</b>`;
  return `<span class="kp-bintang" aria-label="${n} dari ${maks} bintang">${s}</span>`;
}

export function htmlKartuProfil(data) {
  const p = data.profil;
  const g = ambilGame(data);
  const t = infoTingkat(g.bintang);
  const idxTingkat = Math.max(0, TINGKAT.findIndex((x) => x.nama === t.nama));

  // Statistik kuis untuk jenjang yang sedang aktif
  const level = Object.values(data.skor[p.jenjang] || {});
  const jumlah = (kunci) => level.reduce((n, s) => n + (s[kunci] || 0), 0);
  const poin = jumlah("tertinggi");
  const poinMaks = jumlah("maks");
  const kuisSelesai = jumlah("percobaan");
  const benar = jumlah("benar");
  const salah = jumlah("salah");
  const akurasi = benar + salah ? Math.round((benar / (benar + salah)) * 100) : 0;

  const infoXp = t.berikut
    ? `${angka(t.perluLagi)} bintang lagi menuju ${escapeHtml(t.berikut.nama)}`
    : "Pangkat tertinggi tercapai";

  const tangga = TINGKAT.map((r, i) => {
    const status = i < idxTingkat ? "lewat" : i === idxTingkat ? "kini" : "kunci";
    const ikon = status === "kunci" ? SVG_ICONS.lock : status === "lewat" ? SVG_ICONS.checkCircle : SVG_ICONS.star;
    const nama = r.nama.replace(/^Teknisi /, "").replace(/^Master Perakit$/, "Master");
    return `
      <li class="kp-anak ${status}">
        <span class="kp-anak-bulat">${ikon}</span>
        <span class="kp-anak-nama">${escapeHtml(nama)}</span>
        <small>${angka(r.min)}★</small>
      </li>`;
  }).join("");

  const keahlian = DAFTAR_INFO.map((i) => {
    const s = g.stat[i.id] || { main: 0, terbaik: 0 };
    return `
      <li class="kp-skill">
        <span class="kp-skill-ikon">${SVG_ICONS[i.ikon] || ""}</span>
        <span class="kp-skill-teks"><strong>${escapeHtml(i.judul)}</strong><small>${s.main ? `${angka(s.main)}x dimainkan` : "Belum dimainkan"}</small></span>
        ${bintangHtml(s.terbaik)}
      </li>`;
  }).join("");

  return `
    <h2 class="sr-only" id="judul-kartu-profil">Kartu profil ${escapeHtml(p.nama)}</h2>

    <section class="kp-id" aria-label="Kartu teknisi">
      <svg class="kp-sirkuit" viewBox="0 0 120 90" aria-hidden="true">
        <g fill="none" stroke="#2de2c8" stroke-width="1.5" stroke-linecap="round">
          <path d="M0 20H40L52 32H120"/><path d="M20 0V28L34 42H120"/><path d="M0 60H60L72 48H120"/><path d="M50 90V66L64 52H120"/>
        </g>
        <circle cx="40" cy="20" r="3" fill="#2de2c8"/><circle cx="60" cy="60" r="3" fill="#2de2c8"/>
      </svg>
      <div class="kp-id-atas">
        <div class="kp-avatar">${ambilAvatarSvg(p.avatar)}</div>
        <div class="kp-id-teks">
          <small>Kartu teknisi · ${escapeHtml(p.noTeknisi || "TKN-0000")}</small>
          <h3>${escapeHtml(p.nama)}</h3>
          <span>${LABEL_JENJANG[p.jenjang] || ""} · Kelas ${p.kelas}</span>
        </div>
      </div>
      <div class="kp-xp">
        <div class="kp-xp-baris"><b class="kp-pangkat">${escapeHtml(t.nama)}</b><span>${angka(g.bintang)} bintang</span></div>
        <div class="kp-xp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t.persen}"><i style="width:${Math.max(t.persen, 4)}%"></i></div>
        <small>${infoXp}</small>
      </div>
    </section>

    <h3 class="kp-judul">Tangga pangkat</h3>
    <ol class="kp-tangga">${tangga}</ol>

    <h3 class="kp-judul">Statistik kuis <small>${LABEL_JENJANG[p.jenjang] || ""}</small></h3>
    <div class="kp-stat">
      <div class="kp-tile t-kuning"><span>${SVG_ICONS.trophy}</span><div><b>${angka(poin)}</b><small>Poin · maks ${angka(poinMaks)}</small></div></div>
      <div class="kp-tile t-ungu"><span>${SVG_ICONS.star}</span><div><b>${angka(g.bintang)}</b><small>Bintang game</small></div></div>
      <div class="kp-tile t-hijau"><span>${SVG_ICONS.checkCircle}</span><div><b>${akurasi}%</b><small>Akurasi terakhir</small></div></div>
      <div class="kp-tile t-biru"><span>${SVG_ICONS.book}</span><div><b>${angka(kuisSelesai)}</b><small>Kuis selesai</small></div></div>
    </div>

    <h3 class="kp-judul">Keahlian per game</h3>
    <ul class="kp-skills">${keahlian}</ul>

    <h3 class="kp-judul">Lencana</h3>
    ${htmlLencana(g)}

    <div class="kp-aksi">
      <button type="button" class="btn-primer" data-aksi="edit"><span>Edit profil</span></button>
      <button type="button" class="btn-sekunder" data-aksi="pengaturan"><span>Pengaturan</span></button>
    </div>`;
}
