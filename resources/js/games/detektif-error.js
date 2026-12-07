// src/games/detektif-error.js
// Game 4: Detektif Error - cari penyebab masalah dari gejala PC yang bermasalah.

import { DETEKTIF } from "../data/game/detektif.js";
import { SVG_ICONS, ikonInline } from "../ui/icons.js";
import { acak, ambilAcak, headerGame, layarHasil, nada, getar, bintangTeks } from "./ui.js";
import { ambilGame, catatHasil } from "./state.js";
import { escapeHtml } from "../utils/html.js";

export const INFO = {
  id: "detektif",
  judul: "Detektif Error",
  deskripsi: "Baca gejalanya, tebak penyebab masalah PC dengan tepat.",
  ikon: "search",
  warna: "biru"
};

const JUMLAH_KASUS = 5;

export function hentikan() { /* tidak ada timer */ }

export function render(kontainer, ctx) {
  const g = ambilGame(ctx.data());
  kontainer.innerHTML = `
    ${headerGame(INFO.judul, "Bantu teknisi menemukan penyebab PC yang bermasalah.")}
    <section class="kartu-hasil-kuis gm-mulai" style="text-align:left;align-items:stretch">
      <ul class="gm-aturan">
        <li>Ada <b>${JUMLAH_KASUS} kasus</b>. Pilih penyebab yang paling mungkin untuk tiap gejala.</li>
        <li>Benar tanpa petunjuk = <b>2 poin</b>. Benar dengan petunjuk = <b>1 poin</b>. Salah = 0.</li>
        <li>Tombol 💡 Petunjuk mencoret dua pilihan yang salah (sekali per kasus).</li>
        <li>Bintang: <b>3</b> jika 9-10 poin, <b>2</b> jika 6-8 poin, selebihnya <b>1</b>.</li>
      </ul>
      <p class="gm-catatan">Terbaik: <span class="gm-bintang-kecil">${bintangTeks(g.stat.detektif.terbaik)}</span> · Dimainkan ${g.stat.detektif.main}x</p>
      <button class="btn-primer" id="gm-mulai" style="width:100%;justify-content:center"><span>Mulai Menyelidiki</span></button>
    </section>
  `;
  kontainer.querySelector("#gm-mulai").addEventListener("click", () => mulaiRonde(kontainer, ctx));
}

function mulaiRonde(kontainer, ctx) {
  function resolveFoto(fotoKey) {
    if (!fotoKey) return null;
    if (ctx && typeof ctx.fotoUrl === "function") return ctx.fotoUrl(fotoKey);
    if (typeof window !== "undefined" && typeof window.fotoUrl === "function") return window.fotoUrl(fotoKey);
    return null;
  }

  const kodeJenjang = ctx.profil().jenjang;
  const bankKasus = DETEKTIF[kodeJenjang] || DETEKTIF.sma;
  const kasusRonde = ambilAcak(bankKasus, JUMLAH_KASUS).map((k) => ({
    ...k,
    opsi: acak(k.pilihan.map((teks, i) => ({ teks, benar: i === 0 })))
  }));
  const state = { idx: 0, poin: 0, benarSemua: 0, petunjuk: false, tercoret: [], terjawab: null };
  const HURUF = ["A", "B", "C", "D"];

  function gambarKasus() {
    const k = kasusRonde[state.idx];
    const fUrl = resolveFoto(k.foto);
    const opsiHtml = k.opsi
      .map((o, i) => {
        const kelas = ["btn-opsi-jawaban"];
        if (state.terjawab !== null) {
          if (o.benar) kelas.push("jawaban-benar");
          else if (i === state.terjawab) kelas.push("jawaban-salah");
        }
        if (state.tercoret.includes(i)) kelas.push("gm-coret");
        return `<button class="${kelas.join(" ")}" data-i="${i}" ${state.terjawab !== null || state.tercoret.includes(i) ? "disabled" : ""}>
          <span class="huruf-opsi">${HURUF[i]}</span><span>${escapeHtml(o.teks)}</span></button>`;
      })
      .join("");

    let umpan = "";
    if (state.terjawab !== null) {
      const benar = k.opsi[state.terjawab].benar;
      umpan = `
        <div class="kotak-umpan-balik">
          <div class="umpan-balik-status ${benar ? "benar" : "salah"}">${benar ? `${ikonInline("checkCircle", "ik-hijau")} Tepat sekali!` : `${ikonInline("xMark", "ik-merah")} Belum tepat`}</div>
          <p class="umpan-balik-penjelasan">${escapeHtml(k.penjelasan)}</p>
          <button class="btn-primer" id="gm-lanjut" style="margin-left:auto"><span>${state.idx + 1 === kasusRonde.length ? "Lihat Hasil" : "Kasus Berikutnya →"}</span></button>
        </div>`;
    }

    kontainer.innerHTML = `
      ${headerGame(INFO.judul)}
      <div class="gm-bar-info">
        <span class="gm-chip-info">${ikonInline("clipboard", "ik-biru")} Kasus <b>${state.idx + 1}/${kasusRonde.length}</b></span>
        <span class="gm-chip-info">${ikonInline("star", "ik-emas")} Poin <b>${state.poin}</b></span>
      </div>
      <section class="gm-kasus">
        <div class="gm-kasus-judul">${SVG_ICONS.search}<h2>${escapeHtml(k.judul)}</h2></div>
        ${fUrl ? `
          <div class="gm-kasus-media">
            <img src="${fUrl}" alt="${escapeHtml(k.judul)}" class="gm-kasus-foto" onerror="this.parentElement.style.display='none'" onclick="window.bukaLightbox && window.bukaLightbox(this.src, this.alt)" />
          </div>
        ` : ""}
        <p class="gm-kasus-gejala">${escapeHtml(k.gejala)}</p>
        <p class="gm-label" style="margin:10px 0 6px">Apa penyebab paling mungkin?</p>
        <div class="daftar-opsi-jawaban">${opsiHtml}</div>
        ${state.terjawab === null ? `<button class="btn-sekunder" id="gm-petunjuk" style="margin-top:10px" ${state.petunjuk ? "disabled" : ""}>${ikonInline("bulb", "ik-emas")}<span>Petunjuk (nilai jadi 1)</span></button>` : ""}
        ${umpan}
      </section>
    `;

    kontainer.querySelectorAll(".btn-opsi-jawaban").forEach((b) => {
      b.addEventListener("click", () => jawab(Number(b.dataset.i)));
    });
    const p = kontainer.querySelector("#gm-petunjuk");
    if (p) p.addEventListener("click", pakaiPetunjuk);
    const l = kontainer.querySelector("#gm-lanjut");
    if (l) l.addEventListener("click", lanjut);
  }

  function pakaiPetunjuk() {
    if (state.petunjuk || state.terjawab !== null) return;
    const k = kasusRonde[state.idx];
    const salah = k.opsi.map((o, i) => (o.benar ? -1 : i)).filter((i) => i >= 0);
    state.tercoret = ambilAcak(salah, 2);
    state.petunjuk = true;
    nada("pilih", ctx.volumeEfek());
    gambarKasus();
  }

  function jawab(i) {
    if (state.terjawab !== null) return;
    const k = kasusRonde[state.idx];
    state.terjawab = i;
    if (k.opsi[i].benar) {
      state.poin += state.petunjuk ? 1 : 2;
      state.benarSemua += 1;
      nada("benar", ctx.volumeEfek());
    } else {
      nada("salah", ctx.volumeEfek());
      getar(60);
    }
    gambarKasus();
  }

  function lanjut() {
    if (state.idx + 1 >= kasusRonde.length) { selesai(); return; }
    state.idx += 1;
    state.petunjuk = false;
    state.tercoret = [];
    state.terjawab = null;
    gambarKasus();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function selesai() {
    const maks = kasusRonde.length * 2;
    const bintang = state.poin >= maks - 1 ? 3 : state.poin >= Math.ceil(maks * 0.6) ? 2 : 1;
    const catatan = catatHasil(ctx, { game: "detektif", bintang });
    layarHasil(kontainer, ctx, {
      judul: "Penyelidikan Selesai!",
      pesan: bintang === 3 ? "Detektif jempolan! Hampir semua kasus terpecahkan." : "Terus berlatih, kamu pasti makin jago.",
      bintang,
      baris: [
        { label: "Poin", nilai: `${state.poin}/${maks}` },
        { label: "Kasus Benar", nilai: `${state.benarSemua}/${kasusRonde.length}` },
        { label: "Bintang", nilai: bintangTeks(bintang) }
      ],
      catatan,
      onUlang: () => mulaiRonde(kontainer, ctx),
      hrefMenu: "#/game"
    });
  }

  gambarKasus();
}
