// src/games/kilat.js
// Game 5: Kilat Benar/Salah - jawab cepat sebelum waktu habis, kumpulkan kombo.

import { KILAT } from "../data/game/kilat.js";
import { ikonInline } from "../ui/icons.js";
import { ambilAcak, headerGame, layarHasil, nada, getar, bintangTeks } from "./ui.js";
import { ambilGame, catatHasil } from "./state.js";
import { escapeHtml } from "../utils/html.js";

export const INFO = {
  id: "kilat",
  judul: "Kilat Benar/Salah",
  deskripsi: "10 pernyataan, 6 detik per soal. Cepat dan tepat!",
  ikon: "bolt",
  warna: "kuning"
};

const JUMLAH_SOAL = 10;
const WAKTU_DETIK = 6;

let timerId = null;
let jedaId = null;

export function hentikan() {
  if (timerId) clearInterval(timerId);
  if (jedaId) clearTimeout(jedaId);
  timerId = null;
  jedaId = null;
}

export function render(kontainer, ctx) {
  hentikan();
  const g = ambilGame(ctx.data());
  kontainer.innerHTML = `
    ${headerGame(INFO.judul, "Tekan BENAR atau SALAH secepat mungkin.")}
    <section class="kartu-hasil-kuis gm-mulai" style="text-align:left;align-items:stretch">
      <ul class="gm-aturan">
        <li>Ada <b>${JUMLAH_SOAL} pernyataan</b>, tiap soal <b>${WAKTU_DETIK} detik</b>. Waktu habis dihitung salah.</li>
        <li>Jawab benar berturut-turut untuk mendapat <b>kombo</b> dan skor tambahan.</li>
        <li>Bintang: <b>3</b> jika benar 9-10, <b>2</b> jika benar 7-8, selebihnya <b>1</b>.</li>
      </ul>
      <p class="gm-catatan">Terbaik: <span class="gm-bintang-kecil">${bintangTeks(g.stat.kilat.terbaik)}</span> · Dimainkan ${g.stat.kilat.main}x</p>
      <button class="btn-primer" id="gm-mulai" style="width:100%;justify-content:center"><span>Mulai!</span></button>
    </section>
  `;
  kontainer.querySelector("#gm-mulai").addEventListener("click", () => mulaiRonde(kontainer, ctx));
}

function mulaiRonde(kontainer, ctx) {
  hentikan();
  const kodeJenjang = ctx.profil().jenjang;
  const soal = ambilAcak(KILAT[kodeJenjang] || KILAT.sma, JUMLAH_SOAL);
  const state = { idx: 0, benar: 0, skor: 0, kombo: 0, komboMaks: 0, terjawab: false, mulaiSoal: 0 };

  function tampilSoal() {
    hentikan();
    const s = soal[state.idx];
    state.terjawab = false;
    state.mulaiSoal = Date.now();
    kontainer.innerHTML = `
      ${headerGame(INFO.judul)}
      <div class="gm-bar-info">
        <span class="gm-chip-info">${ikonInline("puzzle", "ik-ungu")} <b>${state.idx + 1}/${soal.length}</b></span>
        <span class="gm-chip-info">${ikonInline("star", "ik-emas")} Skor <b id="gm-skor">${state.skor}</b></span>
        <span class="gm-chip-info ${state.kombo >= 3 ? "kombo" : ""}" id="gm-kombo-chip">${ikonInline("flame", "ik-oranye")} Kombo <b id="gm-kombo">${state.kombo}</b></span>
      </div>
      <div class="gm-timerbar" role="progressbar" aria-label="Sisa waktu"><i id="gm-timerbar-isi" style="width:100%"></i></div>
      <div class="gm-kilat-kartu" id="gm-kilat-kartu"><p>${escapeHtml(s.p)}</p></div>
      <div class="gm-kilat-tombol">
        <button class="gm-btn-benar" data-jawab="true"><span>✔</span> BENAR</button>
        <button class="gm-btn-salah" data-jawab="false"><span>✖</span> SALAH</button>
      </div>
      <div class="gm-pesan info" id="gm-kilat-pesan" role="status" aria-live="polite" style="min-height:3.2em">Baca pernyataannya, lalu putuskan!</div>
    `;
    kontainer.querySelectorAll("[data-jawab]").forEach((b) => {
      b.addEventListener("click", () => jawab(b.dataset.jawab === "true"));
    });
    let detikTerakhir = WAKTU_DETIK;
    timerId = setInterval(() => {
      const sisa = WAKTU_DETIK - (Date.now() - state.mulaiSoal) / 1000;
      const isi = kontainer.querySelector("#gm-timerbar-isi");
      if (isi) {
        isi.style.width = Math.max(0, (sisa / WAKTU_DETIK) * 100) + "%";
        isi.classList.toggle("genting", sisa <= 2);
      }
      const dBulat = Math.ceil(sisa);
      if (sisa > 0 && sisa <= 2 && dBulat < detikTerakhir) {
        detikTerakhir = dBulat;
        nada("waktu", ctx.volumeEfek());
      }
      if (sisa <= 0) jawab(null);
    }, 80);
  }

  function jawab(pilihan) {
    if (state.terjawab) return;
    state.terjawab = true;
    hentikan();
    const s = soal[state.idx];
    const sisa = Math.max(0, WAKTU_DETIK - (Date.now() - state.mulaiSoal) / 1000);
    const habis = pilihan === null;
    const benar = !habis && pilihan === s.b;

    kontainer.querySelectorAll("[data-jawab]").forEach((b) => {
      b.disabled = true;
      if ((b.dataset.jawab === "true") === s.b) b.classList.add("gm-kunci-benar");
      else if (!habis && (b.dataset.jawab === "true") === pilihan) b.classList.add("gm-kunci-salah");
    });

    const pesanEl = kontainer.querySelector("#gm-kilat-pesan");
    if (benar) {
      state.benar += 1;
      state.kombo += 1;
      state.komboMaks = Math.max(state.komboMaks, state.kombo);
      const tambah = 10 + Math.round(sisa) + (state.kombo >= 3 ? 5 : 0);
      state.skor += tambah;
      nada(state.kombo >= 3 ? "kombo" : "benar", ctx.volumeEfek());
      if (pesanEl) { pesanEl.className = "gm-pesan benar"; pesanEl.textContent = `✔ Benar! +${tambah} poin. ${s.j}`; }
    } else {
      state.kombo = 0;
      nada(habis ? "mati" : "salah", ctx.volumeEfek());
      getar(habis ? 100 : 60);
      if (pesanEl) { pesanEl.className = "gm-pesan salah"; pesanEl.textContent = `${habis ? "⏰ Waktu habis!" : "✖ Kurang tepat."} ${s.j}`; }
    }

    const elSkor = kontainer.querySelector("#gm-skor");
    const elKombo = kontainer.querySelector("#gm-kombo");
    const chipKombo = kontainer.querySelector("#gm-kombo-chip");
    if (elSkor) elSkor.textContent = state.skor;
    if (elKombo) elKombo.textContent = state.kombo;
    if (chipKombo) chipKombo.classList.toggle("kombo", state.kombo >= 3);

    jedaId = setTimeout(() => {
      if (state.idx + 1 >= soal.length) selesai();
      else { state.idx += 1; tampilSoal(); }
    }, benar ? 1300 : 2300);
  }

  function selesai() {
    hentikan();
    const bintang = state.benar >= 9 ? 3 : state.benar >= 7 ? 2 : 1;
    const catatan = catatHasil(ctx, { game: "kilat", bintang });
    layarHasil(kontainer, ctx, {
      judul: "Ronde Selesai!",
      pesan: bintang === 3 ? "Luar biasa cepat dan tepat!" : "Latihan lagi, kecepatanmu pasti meningkat.",
      bintang,
      baris: [
        { label: "Benar", nilai: `${state.benar}/${soal.length}` },
        { label: "Skor", nilai: state.skor },
        { label: "Kombo Maks", nilai: state.komboMaks }
      ],
      catatan,
      onUlang: () => mulaiRonde(kontainer, ctx),
      hrefMenu: "#/game"
    });
  }

  tampilSoal();
}
