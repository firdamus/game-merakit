// src/games/ui.js
// Helper tampilan & efek yang dipakai bersama oleh semua mini game.

import { SVG_ICONS } from "../ui/icons.js";
import { escapeHtml } from "../utils/html.js";

/** Salinan array yang diacak (Fisher-Yates). */
export function acak(daftar) {
  const a = daftar.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Ambil n elemen acak tanpa pengulangan. */
export function ambilAcak(daftar, n) {
  return acak(daftar).slice(0, n);
}

/** Bintang berbentuk teks: ★★☆ */
export function bintangTeks(n, maks = 3) {
  let s = "";
  for (let i = 0; i < maks; i++) s += i < n ? "★" : "☆";
  return s;
}

export function formatWaktu(detik) {
  const m = Math.floor(detik / 60);
  const s = Math.floor(detik % 60);
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

/** Kepala halaman game: tombol kembali + judul + deskripsi singkat. */
export function headerGame(judul, deskripsi, hrefKembali) {
  return `
    <div class="header-subhalaman">
      <a href="${hrefKembali || "#/game"}" class="btn-kembali">← Menu Game</a>
    </div>
    <h1 class="gm-judul">${escapeHtml(judul)}</h1>
    ${deskripsi ? `<p class="gm-sub">${escapeHtml(deskripsi)}</p>` : ""}
  `;
}

/** Nada pendek (tanpa berkas audio). Mengikuti volume efek pemain. */
let audioCtx = null;
export function nada(tipe, volume) {
  try {
    const vol = typeof volume === "number" ? volume : 0.8;
    if (vol <= 0) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const urutan = {
      benar: [[660, 0], [880, 0.09]],
      salah: [[220, 0], [165, 0.11]],
      menang: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]],
      pilih: [[520, 0]]
    }[tipe] || [];
    const mulai = audioCtx.currentTime;
    urutan.forEach(([frek, jeda]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = frek;
      gain.gain.setValueAtTime(0.0001, mulai + jeda);
      gain.gain.exponentialRampToValueAtTime(0.12 * vol, mulai + jeda + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, mulai + jeda + 0.22);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(mulai + jeda);
      osc.stop(mulai + jeda + 0.25);
    });
  } catch (e) { /* suara hanya pelengkap */ }
}

export function getar(ms) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* tidak didukung */ }
}

/**
 * Layar hasil umum.
 * opsi: { judul, pesan, bintang, baris:[{label,nilai}], catatan (hasil catatHasil), onUlang, hrefMenu }
 */
export function layarHasil(kontainer, ctx, opsi) {
  const c = opsi.catatan || { bintangDapat: 0, bonus: 0, lencanaBaru: [], misiSelesai: [] };
  const baris = (opsi.baris || [])
    .map((b) => `<div class="stat-item"><span>${escapeHtml(b.label)}</span><strong>${escapeHtml(String(b.nilai))}</strong></div>`)
    .join("");
  const lencana = c.lencanaBaru.length
    ? `<div class="gm-hadiah-blok"><h3>🎖️ Lencana Baru!</h3>${c.lencanaBaru
        .map((l) => `<div class="gm-hadiah-item">${l.ikon ? SVG_ICONS[l.ikon] || "" : ""}<span>${escapeHtml(l.nama)}</span></div>`)
        .join("")}</div>`
    : "";
  const misi = c.misiSelesai.length
    ? `<div class="gm-hadiah-blok"><h3>✅ Misi Selesai!</h3>${c.misiSelesai
        .map((m) => `<div class="gm-hadiah-item"><span>${escapeHtml(m.teks)}</span><b>+${m.hadiah} ⭐</b></div>`)
        .join("")}</div>`
    : "";

  kontainer.innerHTML = `
    <section class="kartu-hasil-kuis gm-hasil">
      <div class="gm-hasil-bintang" aria-label="${opsi.bintang} dari 3 bintang">${bintangTeks(opsi.bintang)}</div>
      <h2 class="gm-judul" style="margin:0">${escapeHtml(opsi.judul)}</h2>
      <p class="gm-sub" style="text-align:center">${escapeHtml(opsi.pesan || "")}</p>
      <div class="grid-statistik-hasil">${baris}</div>
      <div class="gm-hadiah-total">+${c.bintangDapat + c.bonus} ⭐ <small>${c.bonus ? `(termasuk bonus misi +${c.bonus})` : "bintang diperoleh"}</small></div>
      ${misi}${lencana}
      <div class="hasil-grup-tombol">
        <button class="btn-primer" id="gm-btn-ulang"><span>Main Lagi</span></button>
        <a class="btn-sekunder" href="${opsi.hrefMenu || "#/game"}"><span>Menu Game</span></a>
      </div>
    </section>
  `;
  const ulang = kontainer.querySelector("#gm-btn-ulang");
  if (ulang && opsi.onUlang) ulang.addEventListener("click", opsi.onUlang);
  if (opsi.bintang >= 2) {
    nada("menang", ctx.volumeEfek());
    ctx.konfeti(opsi.bintang >= 3 ? 40 : 24);
  }
}
