// src/games/rakit-virtual.js
// Game 1: Rakit PC Virtual - pasang komponen ke slot motherboard yang benar.
// Cara main: ketuk komponen lalu ketuk slot, atau seret komponen ke slot.

import { RAKIT } from "../data/game/rakit.js";
import { SVG_ICONS, ikonInline } from "../ui/icons.js";
import { escapeHtml } from "../utils/html.js";
import { headerGame, layarHasil, formatWaktu, nada, getar, bintangTeks } from "./ui.js";
import { ambilGame, catatHasil } from "./state.js";

export const INFO = {
  id: "rakit",
  judul: "Rakit PC Virtual",
  deskripsi: "Pasang CPU, RAM, SSD, dan kawan-kawan ke slot yang benar.",
  ikon: "cpu",
  warna: "oranye"
};

let timerId = null;
let bersihSeret = null;

export function hentikan() {
  if (timerId) clearInterval(timerId);
  timerId = null;
  if (bersihSeret) bersihSeret();
  bersihSeret = null;
}

export function render(kontainer, ctx) {
  hentikan();
  const kodeJenjang = ctx.profil().jenjang;
  const spec = RAKIT[kodeJenjang] || RAKIT.sma;
  const g = ambilGame(ctx.data());

  kontainer.innerHTML = `
    ${headerGame(INFO.judul, "Rakit komputer secara virtual, seperti merakit sungguhan.")}
    <section class="kartu-hasil-kuis gm-mulai" style="text-align:left;align-items:stretch">
      <h2 class="gm-judul" style="margin:0">${escapeHtml(spec.judul)}</h2>
      <ul class="gm-aturan">
        <li>Ketuk komponen, lalu ketuk slot tujuannya. Bisa juga <b>seret</b> komponen ke slot.</li>
        <li>Salah slot atau salah urutan? Komponen akan ditolak dan dihitung sebagai kesalahan.</li>
        <li>Bintang: <b>3</b> jika tanpa kesalahan, <b>2</b> jika paling banyak 2 kesalahan, selebihnya <b>1</b>.</li>
      </ul>
      <p class="gm-catatan">Terbaik: <span class="gm-bintang-kecil">${bintangTeks(g.stat.rakit.terbaik)}</span> · Dimainkan ${g.stat.rakit.main}x</p>
      <button class="btn-primer" id="gm-mulai" style="width:100%;justify-content:center"><span>Mulai Merakit</span></button>
    </section>
  `;
  kontainer.querySelector("#gm-mulai").addEventListener("click", () => mulaiRonde(kontainer, ctx, spec));
}

function mulaiRonde(kontainer, ctx, spec) {
  hentikan();
  const state = {
    ditempatkan: {}, // slotId -> komponenId
    terpilih: null,
    salah: 0,
    mulai: Date.now(),
    pesan: "Pilih komponen di bawah, lalu ketuk slot yang tepat.",
    jenisPesan: "info",
    selesai: false
  };
  const totalKomp = spec.komponen.length;
  const kompById = (id) => spec.komponen.find((k) => k.id === id);
  const slotById = (id) => spec.slot.find((s) => s.id === id);

  function resolveFoto(fotoKey) {
    if (!fotoKey) return null;
    if (ctx && typeof ctx.fotoUrl === "function") return ctx.fotoUrl(fotoKey);
    if (typeof window !== "undefined" && typeof window.fotoUrl === "function") return window.fotoUrl(fotoKey);
    return null;
  }

  function renderIkon(item) {
    if (!item) return "";
    const fUrl = resolveFoto(item.foto);
    if (fUrl) {
      return `<img src="${fUrl}" class="gm-chip-foto" alt="${escapeHtml(item.nama)}" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='inline-flex';" /><span class="gm-chip-svg-fallback" style="display:none">${SVG_ICONS[item.ikon] || ""}</span>`;
    }
    return SVG_ICONS[item.ikon] || "";
  }

  function periksa(kompId, slotId) {
    const k = kompById(kompId);
    const s = slotById(slotId);
    if (!k || !s) return { ok: false, pesan: "Komponen atau slot tidak dikenali.", hitungSalah: false };
    if (state.ditempatkan[s.id]) return { ok: false, pesan: `${s.label} sudah terisi.`, hitungSalah: false };
    if (k.tipe !== s.terima) {
      return { ok: false, pesan: `✖ ${k.nama} tidak cocok di ${s.label}. ${k.tempat}`, hitungSalah: true };
    }
    const kurang = (s.butuh || []).filter((id) => !state.ditempatkan[id]);
    if (kurang.length) return { ok: false, pesan: `✖ ${s.pesanUrut || "Urutan pemasangan belum tepat."}`, hitungSalah: true };
    if (s.ideal === false) return { ok: false, pesan: `✖ ${s.pesanTidakIdeal}`, hitungSalah: true };
    return { ok: true, pesan: `✔ ${k.nama} terpasang di ${s.label}.` };
  }

  function coba(kompId, slotId) {
    if (state.selesai) return;
    const hasil = periksa(kompId, slotId);
    if (hasil.ok) {
      state.ditempatkan[slotId] = kompId;
      state.terpilih = null;
      state.pesan = hasil.pesan;
      state.jenisPesan = "benar";
      nada("item", ctx.volumeEfek());
      gambar({ slot: slotId, jenis: "benar" });
      if (Object.keys(state.ditempatkan).length === totalKomp) selesai();
    } else {
      if (hasil.hitungSalah) state.salah += 1;
      state.pesan = hasil.pesan;
      state.jenisPesan = "salah";
      nada("salah", ctx.volumeEfek());
      getar(60);
      gambar({ slot: slotId, jenis: "salah" });
    }
  }

  function selesai() {
    state.selesai = true;
    hentikan();
    const detik = Math.round((Date.now() - state.mulai) / 1000);
    const bintang = state.salah === 0 ? 3 : state.salah <= 2 ? 2 : 1;
    const catatan = catatHasil(ctx, { game: "rakit", bintang });
    layarHasil(kontainer, ctx, {
      judul: "PC Berhasil Dirakit!",
      pesan: state.salah === 0 ? "Sempurna! Semua komponen terpasang tanpa kesalahan." : "Semua komponen sudah terpasang. Coba lagi untuk mengurangi kesalahan.",
      bintang,
      baris: [
        { label: "Waktu", nilai: formatWaktu(detik) },
        { label: "Kesalahan", nilai: state.salah },
        { label: "Komponen", nilai: totalKomp }
      ],
      catatan,
      onUlang: () => mulaiRonde(kontainer, ctx, spec),
      hrefMenu: "#/game"
    });
  }

  function gambar(efek) {
    const terpasang = Object.keys(state.ditempatkan).length;
    const moboBg = resolveFoto("game-motherboard");
    const moboStyle = moboBg ? `style="background-image:linear-gradient(rgba(14, 62, 41, 0.85), rgba(10, 44, 29, 0.9)), url('${moboBg}');background-size:cover;background-position:center;"` : "";
    const slotHtml = spec.slot
      .map((s) => {
        const isi = state.ditempatkan[s.id] ? kompById(state.ditempatkan[s.id]) : null;
        const kelas = ["gm-slot"];
        if (isi) kelas.push("terisi");
        if (efek && efek.slot === s.id) kelas.push(efek.jenis === "salah" ? "gm-goyang" : "gm-pop");
        return `
          <button class="${kelas.join(" ")}" data-slot="${s.id}" ${isi ? "disabled" : ""} aria-label="${escapeHtml(s.label)}${isi ? " (terisi)" : ""}">
            <span class="gm-slot-label">${escapeHtml(s.label)}</span>
            ${isi ? `<span class="gm-slot-isi">${renderIkon(isi)}<span>${escapeHtml(isi.nama)}</span><i>✓</i></span>` : `<span class="gm-slot-kosong">Kosong</span>`}
          </button>`;
      })
      .join("");
    const sisa = spec.komponen.filter((k) => !Object.values(state.ditempatkan).includes(k.id));
    const chipHtml = sisa
      .map((k) => `<button class="gm-chip ${state.terpilih === k.id ? "terpilih" : ""}" data-komp="${k.id}" aria-pressed="${state.terpilih === k.id}">${renderIkon(k)}<span>${escapeHtml(k.nama)}</span></button>`)
      .join("");

    kontainer.innerHTML = `
      ${headerGame(INFO.judul)}
      <div class="gm-bar-info">
        <span class="gm-chip-info">${ikonInline("clock", "ik-biru")} <b id="gm-waktu">${formatWaktu((Date.now() - state.mulai) / 1000)}</b></span>
        <span class="gm-chip-info">${ikonInline("checkCircle", "ik-hijau")} <b>${terpasang}/${totalKomp}</b></span>
        <span class="gm-chip-info salah">${ikonInline("xMark", "ik-merah")} <b>${state.salah}</b></span>
      </div>
      <div class="gm-pesan ${state.jenisPesan}" role="status" aria-live="polite">${escapeHtml(state.pesan)}</div>
      <h3 class="gm-label">Motherboard</h3>
      <div class="gm-board" ${moboStyle}>${slotHtml}</div>
      <h3 class="gm-label">Komponen (${sisa.length})</h3>
      <div class="gm-tray">${chipHtml}</div>
    `;

    kontainer.querySelectorAll("[data-slot]").forEach((el) => {
      el.addEventListener("click", () => {
        if (!state.terpilih) {
          state.pesan = "Pilih komponen dulu di bagian bawah.";
          state.jenisPesan = "info";
          gambar();
          return;
        }
        coba(state.terpilih, el.dataset.slot);
      });
    });
    kontainer.querySelectorAll("[data-komp]").forEach((el) => {
      const id = el.dataset.komp;
      el.addEventListener("click", () => {
        if (el.dataset.habisSeret) { delete el.dataset.habisSeret; return; }
        state.terpilih = state.terpilih === id ? null : id;
        const k = kompById(id);
        state.pesan = state.terpilih ? `${k.nama} dipilih. Sekarang ketuk slot tujuannya.` : "Pilih komponen di bawah, lalu ketuk slot yang tepat.";
        state.jenisPesan = "info";
        nada("pilih", ctx.volumeEfek());
        gambar();
      });
      el.addEventListener("pointerdown", (e) => mulaiSeret(e, el, id));
    });
  }

  // ---- Seret & lepas (pointer events: jalan di mouse maupun layar sentuh) ----
  function mulaiSeret(e, el, kompId) {
    if (state.selesai || (e.pointerType === "mouse" && e.button !== 0)) return;
    const sx = e.clientX;
    const sy = e.clientY;
    let hantu = null;
    let bergerak = false;
    let slotSorot = null;

    const sorot = (x, y) => {
      const t = document.elementFromPoint(x, y);
      const slotEl = t && t.closest ? t.closest("[data-slot]") : null;
      if (slotSorot && slotSorot !== slotEl) slotSorot.classList.remove("gm-sorot");
      slotSorot = slotEl;
      if (slotEl && !slotEl.disabled) slotEl.classList.add("gm-sorot");
    };
    const gerak = (ev) => {
      if (!bergerak && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
        bergerak = true;
        hantu = el.cloneNode(true);
        hantu.classList.add("gm-hantu");
        hantu.removeAttribute("data-komp");
        document.body.appendChild(hantu);
        el.classList.add("gm-diseret");
      }
      if (hantu) {
        hantu.style.left = ev.clientX + "px";
        hantu.style.top = ev.clientY + "px";
        sorot(ev.clientX, ev.clientY);
        ev.preventDefault();
      }
    };
    const bersih = () => {
      window.removeEventListener("pointermove", gerak);
      window.removeEventListener("pointerup", lepas);
      window.removeEventListener("pointercancel", batal);
      if (hantu) hantu.remove();
      if (slotSorot) slotSorot.classList.remove("gm-sorot");
      hantu = null;
      bersihSeret = null;
    };
    const lepas = (ev) => {
      const adaSeret = bergerak;
      let slotId = null;
      if (adaSeret) {
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const slotEl = t && t.closest ? t.closest("[data-slot]") : null;
        slotId = slotEl ? slotEl.dataset.slot : null;
        el.dataset.habisSeret = "1"; // cegah klik ikutan setelah seret
        setTimeout(() => { delete el.dataset.habisSeret; }, 50);
      }
      bersih();
      if (adaSeret) {
        el.classList.remove("gm-diseret");
        if (slotId) coba(kompId, slotId);
        else { state.pesan = "Lepaskan komponen tepat di atas sebuah slot."; state.jenisPesan = "info"; gambar(); }
      }
    };
    const batal = () => { bersih(); el.classList.remove("gm-diseret"); };

    window.addEventListener("pointermove", gerak, { passive: false });
    window.addEventListener("pointerup", lepas);
    window.addEventListener("pointercancel", batal);
    bersihSeret = bersih;
  }

  gambar();
  timerId = setInterval(() => {
    const el = document.getElementById("gm-waktu");
    if (el) el.textContent = formatWaktu((Date.now() - state.mulai) / 1000);
  }, 1000);
}
