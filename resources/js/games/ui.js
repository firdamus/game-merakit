// src/games/ui.js
// Helper tampilan & efek yang dipakai bersama oleh semua mini game.

import { SVG_ICONS, ikonInline } from "../ui/icons.js";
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

/** Nada efek suara mini game (benar, salah, mati/kalah, item, koin, kombo, menang, pilih, waktu). */
let audioCtx = null;
export function nada(tipe, volume) {
  try {
    const vol = typeof volume === "number" ? volume : 0.8;
    if (vol <= 0) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Format tiap nada: [frek, jedaDetik, durasiDetik, bentukGelombang, pengaliVol]
    const pola = {
      benar: [
        [523.25, 0, 0.12, "triangle", 1.0],
        [659.25, 0.07, 0.13, "triangle", 1.05],
        [783.99, 0.14, 0.22, "triangle", 1.1]
      ],
      salah: [
        [280, 0, 0.14, "sawtooth", 0.7],
        [195, 0.12, 0.24, "sawtooth", 0.75]
      ],
      mati: [
        [392.0, 0, 0.14, "sawtooth", 0.75],
        [349.23, 0.13, 0.14, "sawtooth", 0.75],
        [311.13, 0.26, 0.15, "sawtooth", 0.75],
        [261.63, 0.4, 0.36, "triangle", 0.9]
      ],
      kalah: [
        [392.0, 0, 0.14, "sawtooth", 0.75],
        [349.23, 0.13, 0.14, "sawtooth", 0.75],
        [311.13, 0.26, 0.15, "sawtooth", 0.75],
        [261.63, 0.4, 0.36, "triangle", 0.9]
      ],
      item: [
        [523.25, 0, 0.09, "square", 0.65],
        [659.25, 0.06, 0.09, "square", 0.68],
        [783.99, 0.12, 0.09, "square", 0.72],
        [1046.5, 0.18, 0.12, "triangle", 1.05],
        [1318.5, 0.26, 0.24, "triangle", 1.1]
      ],
      koin: [
        [987.77, 0, 0.08, "square", 0.6],
        [1318.5, 0.07, 0.18, "square", 0.65]
      ],
      kombo: [
        [659.25, 0, 0.08, "triangle", 0.95],
        [880.0, 0.06, 0.09, "triangle", 1.0],
        [1174.66, 0.12, 0.2, "triangle", 1.1]
      ],
      menang: [
        [523.25, 0, 0.11, "triangle", 1.0],
        [659.25, 0.1, 0.11, "triangle", 1.0],
        [783.99, 0.2, 0.13, "triangle", 1.05],
        [1046.5, 0.32, 0.26, "triangle", 1.15],
        [783.99, 0.52, 0.1, "triangle", 0.95],
        [1046.5, 0.62, 0.32, "triangle", 1.2]
      ],
      pilih: [
        [540, 0, 0.07, "triangle", 0.8]
      ],
      balik: [
        [460, 0, 0.06, "sine", 0.85],
        [620, 0.04, 0.07, "sine", 0.8]
      ],
      waktu: [
        [880, 0, 0.06, "square", 0.45]
      ]
    }[tipe] || [];

    const mulai = audioCtx.currentTime;
    pola.forEach(([frek, jeda, dur = 0.2, gel = "triangle", mult = 1]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = gel;
      osc.frequency.value = frek;
      gain.gain.setValueAtTime(0.0001, mulai + jeda);
      gain.gain.exponentialRampToValueAtTime(0.13 * vol * mult, mulai + jeda + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, mulai + jeda + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(mulai + jeda);
      osc.stop(mulai + jeda + dur + 0.03);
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
    ? `<div class="gm-hadiah-blok"><h3>${ikonInline("medal", "ik-emas")} Lencana Baru!</h3>${c.lencanaBaru
        .map((l) => `<div class="gm-hadiah-item">${l.ikon ? SVG_ICONS[l.ikon] || "" : ""}<span>${escapeHtml(l.nama)}</span></div>`)
        .join("")}</div>`
    : "";
  const misi = c.misiSelesai.length
    ? `<div class="gm-hadiah-blok"><h3>${ikonInline("checkCircle", "ik-hijau")} Misi Selesai!</h3>${c.misiSelesai
        .map((m) => `<div class="gm-hadiah-item"><span>${escapeHtml(m.teks)}</span><b>+${m.hadiah} ${ikonInline("star", "ik-emas")}</b></div>`)
        .join("")}</div>`
    : "";

  kontainer.innerHTML = `
    <section class="kartu-hasil-kuis gm-hasil">
      <div class="gm-hasil-bintang" aria-label="${opsi.bintang} dari 3 bintang">${bintangTeks(opsi.bintang)}</div>
      <h2 class="gm-judul" style="margin:0">${escapeHtml(opsi.judul)}</h2>
      <p class="gm-sub" style="text-align:center">${escapeHtml(opsi.pesan || "")}</p>
      <div class="grid-statistik-hasil">${baris}</div>
      <div class="gm-hadiah-total">+${c.bintangDapat + c.bonus} ${ikonInline("star", "ik-emas")} <small>${c.bonus ? `(termasuk bonus misi +${c.bonus})` : "bintang diperoleh"}</small></div>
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
  } else {
    nada("kalah", ctx.volumeEfek());
  }
  if (c.lencanaBaru.length > 0 || c.misiSelesai.length > 0) {
    setTimeout(() => nada("item", ctx.volumeEfek()), 450);
  }
}
