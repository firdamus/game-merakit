// src/games/kartu-pasangan.js
// Game 3: Pasangkan Kartu - cocokkan istilah komponen dengan fungsinya (memory game).

import { KARTU } from "../data/game/kartu.js";
import { ikonInline } from "../ui/icons.js";
import { acak, ambilAcak, formatWaktu, headerGame, layarHasil, nada, getar, bintangTeks } from "./ui.js";
import { ambilGame, catatHasil } from "./state.js";
import { escapeHtml } from "../utils/html.js";

export const INFO = {
  id: "kartu",
  judul: "Pasangkan Kartu",
  deskripsi: "Cocokkan nama komponen dengan fungsinya. Ingat posisi kartunya!",
  ikon: "cards",
  warna: "pink"
};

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
    ${headerGame(INFO.judul, "Balik dua kartu. Jika istilah dan fungsinya cocok, pasangan terkunci.")}
    <section class="kartu-hasil-kuis gm-mulai" style="text-align:left;align-items:stretch">
      <ul class="gm-aturan">
        <li>Kartu <b class="gm-warna-t">ungu</b> berisi nama komponen, kartu <b class="gm-warna-f">pink</b> berisi fungsinya.</li>
        <li>Semakin sedikit langkah yang dipakai, semakin banyak bintangnya.</li>
      </ul>
      <p class="gm-catatan">Terbaik: <span class="gm-bintang-kecil">${bintangTeks(g.stat.kartu.terbaik)}</span> · Dimainkan ${g.stat.kartu.main}x</p>
      <div class="gm-pilih-level">
        <button class="btn-primer" data-pasang="6"><span>Mudah (6 pasang)</span></button>
        <button class="btn-sekunder" data-pasang="9"><span>Sulit (9 pasang)</span></button>
      </div>
    </section>
  `;
  kontainer.querySelectorAll("[data-pasang]").forEach((b) => {
    b.addEventListener("click", () => mulaiRonde(kontainer, ctx, Number(b.dataset.pasang)));
  });
}

function mulaiRonde(kontainer, ctx, jumlahPasang) {
  hentikan();
  const kodeJenjang = ctx.profil().jenjang;
  function resolveFoto(fotoKey) {
    if (!fotoKey) return null;
    if (ctx && typeof ctx.fotoUrl === "function") return ctx.fotoUrl(fotoKey);
    if (typeof window !== "undefined" && typeof window.fotoUrl === "function") return window.fotoUrl(fotoKey);
    return null;
  }

  const pool = KARTU[kodeJenjang] || KARTU.sma;
  const pasang = Math.min(jumlahPasang, pool.length);
  const terpilih = ambilAcak(pool, pasang);
  const kartu = acak(
    terpilih.flatMap((p, i) => [
      { uid: "t" + i, pair: i, jenis: "t", teks: p.t, foto: p.foto },
      { uid: "f" + i, pair: i, jenis: "f", teks: p.f }
    ])
  );

  const state = { buka: [], cocok: new Set(), langkah: 0, kunci: false, mulai: Date.now() };

  kontainer.innerHTML = `
    ${headerGame(INFO.judul)}
    <div class="gm-bar-info">
      <span class="gm-chip-info">${ikonInline("clock", "ik-biru")} <b id="gm-waktu">00:00</b></span>
      <span class="gm-chip-info">${ikonInline("refresh", "ik-ungu")} Langkah <b id="gm-langkah">0</b></span>
      <span class="gm-chip-info">${ikonInline("checkCircle", "ik-hijau")} <b id="gm-cocok">0</b>/${pasang}</span>
    </div>
    <div class="gm-kartu-grid" id="gm-grid">
      ${kartu
        .map(
          (k) => {
            const fUrl = resolveFoto(k.foto);
            return `
        <button class="gm-kf jenis-${k.jenis}" data-uid="${k.uid}" aria-label="Kartu tertutup">
          <span class="gm-kf-depan">?</span>
          <span class="gm-kf-belakang">
            ${fUrl ? `<img src="${fUrl}" class="gm-kf-foto" alt="${escapeHtml(k.teks)}" onerror="this.style.display='none'" />` : ""}
            <span class="gm-kf-teks">${escapeHtml(k.teks)}</span>
          </span>
        </button>`;
          }
        )
        .join("")}
    </div>
  `;

  const grid = kontainer.querySelector("#gm-grid");
  const elByUid = {};
  grid.querySelectorAll(".gm-kf").forEach((el) => { elByUid[el.dataset.uid] = el; });
  const dataByUid = {};
  kartu.forEach((k) => { dataByUid[k.uid] = k; });

  const setTeks = (id, v) => { const el = kontainer.querySelector("#" + id); if (el) el.textContent = v; };

  function selesai() {
    hentikan();
    const detik = Math.round((Date.now() - state.mulai) / 1000);
    const bintang = state.langkah <= pasang * 1.5 ? 3 : state.langkah <= pasang * 2.3 ? 2 : 1;
    const catatan = catatHasil(ctx, { game: "kartu", bintang });
    layarHasil(kontainer, ctx, {
      judul: "Semua Pasangan Ketemu!",
      pesan: bintang === 3 ? "Ingatanmu luar biasa!" : "Bagus! Coba lagi dengan langkah lebih sedikit.",
      bintang,
      baris: [
        { label: "Waktu", nilai: formatWaktu(detik) },
        { label: "Langkah", nilai: state.langkah },
        { label: "Pasangan", nilai: pasang }
      ],
      catatan,
      onUlang: () => mulaiRonde(kontainer, ctx, jumlahPasang),
      hrefMenu: "#/game"
    });
  }

  grid.addEventListener("click", (e) => {
    const el = e.target.closest(".gm-kf");
    if (!el || state.kunci) return;
    const uid = el.dataset.uid;
    if (state.buka.includes(uid) || state.cocok.has(dataByUid[uid].pair)) return;

    el.classList.add("terbuka");
    el.setAttribute("aria-label", dataByUid[uid].teks);
    state.buka.push(uid);
    nada("balik", ctx.volumeEfek());
    if (state.buka.length < 2) return;

    state.langkah += 1;
    setTeks("gm-langkah", state.langkah);
    const [a, b] = state.buka.map((u) => dataByUid[u]);

    if (a.pair === b.pair && a.jenis !== b.jenis) {
      state.cocok.add(a.pair);
      state.buka.forEach((u) => { elByUid[u].classList.add("cocok"); elByUid[u].disabled = true; });
      state.buka = [];
      setTeks("gm-cocok", state.cocok.size);
      nada("item", ctx.volumeEfek());
      if (state.cocok.size === pasang) jedaId = setTimeout(selesai, 500);
    } else {
      state.kunci = true;
      nada("salah", ctx.volumeEfek());
      getar(40);
      jedaId = setTimeout(() => {
        state.buka.forEach((u) => {
          elByUid[u].classList.remove("terbuka");
          elByUid[u].setAttribute("aria-label", "Kartu tertutup");
        });
        state.buka = [];
        state.kunci = false;
      }, 900);
    }
  });

  timerId = setInterval(() => setTeks("gm-waktu", formatWaktu((Date.now() - state.mulai) / 1000)), 1000);
}
