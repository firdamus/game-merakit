// src/games/susun-langkah.js
// Game 2: Susun Urutan Langkah - urutkan langkah merakit PC dari materi.
// Cara main: ketuk dua langkah untuk menukar posisi, atau pakai tombol panah.

import { acak, headerGame, layarHasil, nada, getar, bintangTeks } from "./ui.js";
import { ikonInline } from "../ui/icons.js";
import { ambilGame, catatHasil } from "./state.js";
import { escapeHtml } from "../utils/html.js";

export const INFO = {
  id: "urutan",
  judul: "Susun Urutan Langkah",
  deskripsi: "Urutkan langkah-langkah merakit PC dari awal sampai uji nyala.",
  ikon: "listOrder",
  warna: "ungu"
};

export function hentikan() { /* tidak ada timer */ }

export function render(kontainer, ctx) {
  const g = ambilGame(ctx.data());
  kontainer.innerHTML = `
    ${headerGame(INFO.judul, "Langkah perakitan diacak. Susun kembali dengan urutan yang benar.")}
    <section class="kartu-hasil-kuis gm-mulai" style="text-align:left;align-items:stretch">
      <ul class="gm-aturan">
        <li>Ketuk satu langkah, lalu ketuk langkah lain untuk <b>menukar</b> posisinya. Tombol ▲ ▼ juga bisa dipakai.</li>
        <li>Tekan <b>Periksa Urutan</b> kapan saja. Langkah yang sudah tepat akan bertanda hijau.</li>
        <li>Bintang: <b>3</b> jika benar di percobaan pertama, <b>2</b> jika paling banyak 3 percobaan, selebihnya <b>1</b>.</li>
      </ul>
      <p class="gm-catatan">Terbaik: <span class="gm-bintang-kecil">${bintangTeks(g.stat.urutan.terbaik)}</span> · Dimainkan ${g.stat.urutan.main}x</p>
      <button class="btn-primer" id="gm-mulai" style="width:100%;justify-content:center"><span>Mulai Menyusun</span></button>
    </section>
  `;
  kontainer.querySelector("#gm-mulai").addEventListener("click", () => mulaiRonde(kontainer, ctx));
}

function mulaiRonde(kontainer, ctx) {
  const langkah = ctx.materiAktif().langkah || [];
  const asli = langkah.map((l, i) => ({ id: i, judul: l.judul }));
  if (asli.length < 2) {
    kontainer.innerHTML = `${headerGame(INFO.judul)}<p class="gm-catatan">Materi langkah belum tersedia untuk kelas ini.</p>`;
    return;
  }
  let susunan = acak(asli);
  let aman = 0;
  while (susunan.every((it, i) => it.id === i) && aman++ < 10) susunan = acak(asli);

  const state = { susunan, terpilih: null, percobaan: 0, hasil: null, pesan: "Susun langkah-langkah ini dengan urutan yang benar." };

  function tukar(a, b) {
    const t = state.susunan[a];
    state.susunan[a] = state.susunan[b];
    state.susunan[b] = t;
    state.hasil = null;
  }

  function periksa() {
    state.percobaan += 1;
    state.hasil = state.susunan.map((it, i) => it.id === i);
    const benar = state.hasil.filter(Boolean).length;
    if (benar === state.susunan.length) {
      nada("benar", ctx.volumeEfek());
      selesai();
      return;
    }
    nada("salah", ctx.volumeEfek());
    getar(50);
    state.pesan = `${benar} dari ${state.susunan.length} langkah sudah di tempat yang benar. Coba lagi!`;
    gambar();
  }

  function selesai() {
    const bintang = state.percobaan === 1 ? 3 : state.percobaan <= 3 ? 2 : 1;
    const catatan = catatHasil(ctx, { game: "urutan", bintang });
    layarHasil(kontainer, ctx, {
      judul: "Urutan Tepat!",
      pesan: state.percobaan === 1 ? "Hebat! Benar di percobaan pertama." : "Urutan sudah benar. Coba lagi untuk menyusun lebih cepat.",
      bintang,
      baris: [
        { label: "Percobaan", nilai: state.percobaan },
        { label: "Langkah", nilai: state.susunan.length },
        { label: "Bintang", nilai: bintangTeks(bintang) }
      ],
      catatan,
      onUlang: () => mulaiRonde(kontainer, ctx),
      hrefMenu: "#/game"
    });
  }

  function gambar() {
    const baris = state.susunan
      .map((it, i) => {
        const kelas = ["gm-urut-item"];
        if (state.terpilih === i) kelas.push("terpilih");
        if (state.hasil) kelas.push(state.hasil[i] ? "benar" : "salah");
        return `
          <li class="${kelas.join(" ")}" data-i="${i}">
            <span class="gm-urut-no">${i + 1}</span>
            <span class="gm-urut-teks">${escapeHtml(it.judul)}</span>
            <span class="gm-urut-aksi">
              <button data-naik="${i}" aria-label="Naikkan" ${i === 0 ? "disabled" : ""}>▲</button>
              <button data-turun="${i}" aria-label="Turunkan" ${i === state.susunan.length - 1 ? "disabled" : ""}>▼</button>
            </span>
          </li>`;
      })
      .join("");

    kontainer.innerHTML = `
      ${headerGame(INFO.judul)}
      <div class="gm-bar-info">
        <span class="gm-chip-info">${ikonInline("refresh", "ik-ungu")} Percobaan <b>${state.percobaan}</b></span>
        <span class="gm-chip-info">${ikonInline("listOrder", "ik-biru")} <b>${state.susunan.length}</b> langkah</span>
      </div>
      <div class="gm-pesan ${state.hasil ? "salah" : "info"}" role="status" aria-live="polite">${escapeHtml(state.pesan)}</div>
      <ol class="gm-urut-daftar">${baris}</ol>
      <button class="btn-primer" id="gm-periksa" style="width:100%;justify-content:center;margin-top:12px"><span>Periksa Urutan</span></button>
    `;

    kontainer.querySelectorAll(".gm-urut-item").forEach((li) => {
      li.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        const i = Number(li.dataset.i);
        if (state.terpilih === null) state.terpilih = i;
        else if (state.terpilih === i) state.terpilih = null;
        else { tukar(state.terpilih, i); state.terpilih = null; }
        state.pesan = state.terpilih === null ? "Susun langkah-langkah ini dengan urutan yang benar." : "Ketuk langkah lain untuk menukar posisinya.";
        gambar();
      });
    });
    kontainer.querySelectorAll("[data-naik]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.naik);
      if (i > 0) { tukar(i, i - 1); state.terpilih = null; gambar(); }
    }));
    kontainer.querySelectorAll("[data-turun]").forEach((b) => b.addEventListener("click", () => {
      const i = Number(b.dataset.turun);
      if (i < state.susunan.length - 1) { tukar(i, i + 1); state.terpilih = null; gambar(); }
    }));
    kontainer.querySelector("#gm-periksa").addEventListener("click", periksa);
  }

  gambar();
}
