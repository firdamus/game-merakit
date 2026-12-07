// src/games/boni-run.js
// Game 6: Boni Run - platformer dengan kotak "?" berisi soal pilihan ganda.
// Jawab benar = hadiah (koin, diamond, perisai, power, atau rintangan dipermudah).
// Halaman ini menampilkan PETA LEVEL (1-5); level dimainkan di layar penuh (overlay) di atas halaman.
// Soal disesuaikan jenjang & kelas pemain (lihat boni/soal.js). Kode permainan ada di folder games/boni/.

import { SVG_ICONS, ikonInline } from "../ui/icons.js";
import { ILUSTRASI_BIOMA_BONI } from "../ui/ilustrasi-game.js";
import { escapeHtml } from "../utils/html.js";
import { headerGame, bintangTeks, nada, getar } from "./ui.js";
import { ambilGame, catatHasil } from "./state.js";
import { Mesin } from "./boni/mesin.js";
import { gambarDunia, muatAset } from "./boni/gambar.js";
import { masukan, resetMasukan, pasangKeyboard, pasangTombol } from "./boni/masukan.js";
import { PETA_LEVEL } from "./boni/peta.js";
import { siapkanSoal } from "./boni/soal.js";
import { H, LEBAR_MAKS, LEBAR_MIN, STEP } from "./boni/konstanta.js";

export const INFO = {
  id: "boni",
  judul: "Boni Run",
  deskripsi: "Lompat melewati 5 level, sundul kotak ? dan jawab soal untuk dapat hadiah!",
  ikon: "gamepad",
  warna: "hijau"
};

const JUMLAH_LEVEL = PETA_LEVEL.length;
let sesi = null; // data permainan yang sedang berjalan (null = tidak ada)

/** Hentikan permainan, lepas semua pendengar, dan tutup layar penuh. Aman dipanggil berkali-kali. */
export function hentikan() {
  if (!sesi) return;
  const s = sesi;
  sesi = null;
  s.aktif = false;
  cancelAnimationFrame(s.raf);
  s.lepas.forEach((f) => { try { f(); } catch (e) { /* abaikan */ } });
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  s.layar.remove();
  document.body.classList.remove("bn-sedang-main");
  resetMasukan();
}

// ---------------------------------------------------------------------------
// Halaman peta level
// ---------------------------------------------------------------------------
function dataBoni(ctx) {
  return ambilGame(ctx.data()).boni;
}

export function render(kontainer, ctx) {
  hentikan();
  const g = ambilGame(ctx.data());
  const profil = ctx.profil() || {};
  const labelJenjang = { smp: "SMP", sma: "SMA/MA", smk: "SMK" }[profil.jenjang] || "SMP";
  const bn = g.boni;

  const totalBintangBoni = PETA_LEVEL.reduce((acc, lv) => acc + (bn.bintang[lv.no] || 0), 0);
  const maksBintangBoni = JUMLAH_LEVEL * 3;

  const simpul = PETA_LEVEL.map((lv, i) => {
    const terbuka = lv.no <= bn.buka;
    const sedangAktif = lv.no === bn.buka;
    const bintang = bn.bintang[lv.no] || 0;
    const gambarBioma = ILUSTRASI_BIOMA_BONI[lv.no] || "";
    return `
      <button class="bn-simpul bn-bioma-${lv.no} ${terbuka ? "terbuka" : "terkunci"} ${sedangAktif ? "aktif" : ""} ${i % 2 ? "kanan" : "kiri"}" data-level="${lv.no}"
        aria-label="Level ${lv.no}, ${escapeHtml(lv.nama)}, ${terbuka ? "terbuka" : "terkunci"}">
        <div class="bn-bioma-thumb">
          ${gambarBioma}
          <span class="bn-no">${terbuka ? lv.no : SVG_ICONS.lock}</span>
          ${sedangAktif ? `<span class="bn-badge-lanjut">SIAP MAIN</span>` : ""}
        </div>
        <span class="bn-simpul-teks">
          <span class="bn-simpul-atas">
            <strong>${lv.emoji} ${escapeHtml(lv.nama)}</strong>
            <span class="bn-tag-sulit">${escapeHtml(lv.kesulitan)}</span>
          </span>
          <span class="bn-meta-chip">
            <span>❤️ ${lv.nyawa} Nyawa</span>
            <span>❓ ${lv.kotak} Kotak</span>
          </span>
          <span class="bn-simpul-bawah">
            <em class="gm-bintang-kecil">${bintangTeks(bintang)}</em>
            <span class="bn-pill-aksi">${terbuka ? "Main ▶" : `${ikonInline("lock")} Terkunci`}</span>
          </span>
        </span>
      </button>`;
  }).join("");

  kontainer.innerHTML = `
    ${headerGame(INFO.judul, "Jelajahi 5 dunia Boni Run! Selesaikan tiap level untuk membuka peta berikutnya.")}
    <section class="bn-peta-header">
      <div class="bn-peta-stat">
        <div><small>Level Terbuka</small><b>${bn.buka} / ${JUMLAH_LEVEL}</b></div>
        <div><small>Bintang Peta</small><b>${ikonInline("star", "ik-emas")} ${totalBintangBoni} / ${maksBintangBoni}</b></div>
        <div><small>Soal Aktif</small><b>${escapeHtml(labelJenjang)} Kls ${escapeHtml(String(profil.kelas || ""))}</b></div>
      </div>
    </section>
    <div class="bn-peta-kanvas">
      <div class="bn-peta" role="list">${simpul}</div>
    </div>
    <section class="kartu-hasil-kuis gm-mulai bn-panduan" style="text-align:left;align-items:stretch">
      <ul class="gm-aturan">
        <li>Gerakkan Boni dengan tombol <b>◀ ▶</b>, lompat dengan <b>LOMPAT</b>. Injak musuh, hindari paku dan jurang.</li>
        <li>Sundul kotak <b>?</b> dari bawah: muncul soal pilihan ganda untuk <b>${escapeHtml(labelJenjang)} kelas ${escapeHtml(String(profil.kelas || ""))}</b>.</li>
        <li>Jawaban benar memberi hadiah: <b>koin, diamond, perisai, power</b>, atau <b>rintangan di depan dipermudah</b>.</li>
        <li>Bintang level: <b>3</b> jika benar 80% soal atau lebih, <b>2</b> jika 50% atau lebih, selebihnya <b>1</b>.</li>
      </ul>
    </section>
    <p class="gm-catatan">Soal tiap level berbeda dan makin sulit. Level ${JUMLAH_LEVEL} adalah yang tersulit.</p>
  `;

  kontainer.querySelectorAll("[data-level]").forEach((b) => {
    b.addEventListener("click", () => {
      const no = Number(b.dataset.level);
      if (no > dataBoni(ctx).buka) {
        ctx.toast(`🔒 Selesaikan Level ${no - 1} dulu untuk membuka Level ${no}.`);
        return;
      }
      mulaiLevel(no, kontainer, ctx);
    });
  });
}

// ---------------------------------------------------------------------------
// Permainan layar penuh
// ---------------------------------------------------------------------------
function mulaiLevel(no, kontainer, ctx) {
  hentikan();
  const cfg = PETA_LEVEL[no - 1];
  if (!cfg) return;

  const layar = document.createElement("div");
  layar.className = "bn-layar";
  layar.setAttribute("role", "application");
  layar.setAttribute("aria-label", `Boni Run level ${no}`);
  // Kanvas memenuhi seluruh layar; bilah atas dan tombol kontrol melayang di atasnya.
  layar.innerHTML = `
    <div class="bn-panggung" id="bn-panggung">
      <canvas id="bn-kanvas"></canvas>
      <p class="bn-memuat" id="bn-memuat">Memuat…</p>
    </div>
    <div class="bn-atas" id="bn-atas">
      <button type="button" class="bn-btn-bulat" id="bn-jeda" aria-label="Jeda">❚❚</button>
      <span class="bn-judul">Level ${no} · ${escapeHtml(cfg.nama)}</span>
      <span class="bn-atas-kanan">
        <button type="button" class="bn-btn-bulat" id="bn-penuh" aria-label="Layar penuh">⛶</button>
        <button type="button" class="bn-btn-bulat" id="bn-keluar" aria-label="Keluar ke peta">✕</button>
      </span>
    </div>
    <div class="bn-kontrol">
      <div class="bn-pad">
        <button type="button" class="bn-tombol" id="bn-kiri" aria-label="Kiri">◀</button>
        <button type="button" class="bn-tombol" id="bn-kanan" aria-label="Kanan">▶</button>
      </div>
      <p class="bn-petunjuk">← → atau A D untuk bergerak · Spasi atau ↑ untuk lompat</p>
      <button type="button" class="bn-tombol besar" id="bn-lompat" aria-label="Lompat">LOMPAT</button>
    </div>
    <div class="bn-modal" id="bn-modal" hidden role="dialog" aria-modal="true"></div>
  `;
  document.body.appendChild(layar);
  document.body.classList.add("bn-sedang-main");

  const el = (id) => layar.querySelector("#" + id);
  const kanvas = el("bn-kanvas");
  const c2d = kanvas.getContext("2d");
  const modal = el("bn-modal");

  const mesin = new Mesin(cfg);
  const s = {
    aktif: true, raf: 0, layar, k: 1, lepas: [], mesin, aset: null, soal: [], modalTerbuka: true, selesaiDitangani: false,
    soalAktif: null
  };
  sesi = s;
  mesin.volume = typeof ctx.volumeEfek() === "number" ? ctx.volumeEfek() : 0.8;
  s.soal = siapkanSoal(ctx.profil(), no, mesin.level.jumlahKotak);

  // ---- tombol & keyboard ----
  s.lepas.push(pasangTombol(el("bn-kiri"), "kiri"), pasangTombol(el("bn-kanan"), "kanan"), pasangTombol(el("bn-lompat"), "lompat"));
  s.lepas.push(pasangKeyboard(() => s.aktif && !s.modalTerbuka));

  // ---- ukuran kanvas mengikuti layar penuh (HP potret/lanskap, tablet, desktop) ----
  // Tinggi dunia tetap H (14 tile). Lebar tampilan = lebar layar / skala, dibatasi LEBAR_MIN..LEBAR_MAKS.
  // Layar sempit dan tinggi: skala mengikuti lebar, sisa tinggi menjadi langit di atas dunia.
  const sesuaikan = () => {
    const cw = layar.clientWidth, ch = layar.clientHeight;
    if (!(cw > 0 && ch > 0)) return;
    let skala = ch / H, lebar = cw / skala, tinggi = H;
    if (lebar < LEBAR_MIN) { skala = cw / LEBAR_MIN; lebar = LEBAR_MIN; tinggi = ch / skala; }
    let cssLebar = cw;
    if (lebar > LEBAR_MAKS) { lebar = LEBAR_MAKS; cssLebar = lebar * skala; }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    kanvas.width = Math.max(1, Math.round(cssLebar * dpr));
    kanvas.height = Math.max(1, Math.round(ch * dpr));
    kanvas.style.width = cssLebar + "px";
    kanvas.style.height = ch + "px";
    s.k = (kanvas.width / lebar);
    mesin.lebarLayar = lebar;
    mesin.tinggiLayar = tinggi;
    mesin.margenAtas = Math.max(0, el("bn-atas").getBoundingClientRect().bottom / skala);
    mesin.aturKamera();
    if (s.aset) gambarDunia(c2d, mesin, s.aset, s.k);
  };
  sesuaikan();
  window.addEventListener("resize", sesuaikan);
  s.lepas.push(() => window.removeEventListener("resize", sesuaikan));
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(sesuaikan);
    ro.observe(layar);
    s.lepas.push(() => ro.disconnect());
  }

  // ---- layar penuh (jika didukung browser) ----
  const tombolPenuh = el("bn-penuh");
  if (!layar.requestFullscreen) tombolPenuh.hidden = true;
  else {
    tombolPenuh.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else layar.requestFullscreen().catch(() => {});
    });
  }

  // ---- modal ----
  const bukaModal = (html, aksi) => {
    s.modalTerbuka = true;
    resetMasukan();
    modal.innerHTML = `<div class="bn-modal-kartu">${html}</div>`;
    modal.hidden = false;
    modal.querySelectorAll("[data-aksi]").forEach((b) => b.addEventListener("click", () => aksi(b.dataset.aksi, b)));
    const fokus = modal.querySelector("[data-fokus]") || modal.querySelector("button");
    if (fokus) fokus.focus({ preventScroll: true });
  };
  const tutupModal = () => { modal.hidden = true; modal.innerHTML = ""; s.modalTerbuka = false; resetMasukan(); };

  const keluar = () => { hentikan(); render(kontainer, ctx); };
  const ulangi = () => mulaiLevel(no, kontainer, ctx);

  // ---- jeda ----
  const tampilJeda = () => {
    if (!s.aktif || s.modalTerbuka || mesin.state !== "main") return;
    bukaModal(`
      <h2 class="bn-modal-judul">⏸ Dijeda</h2>
      <p class="bn-modal-sub">Level ${no} · ${escapeHtml(cfg.nama)}</p>
      <div class="bn-modal-tombol">
        <button type="button" class="bn-btn" data-aksi="lanjut" data-fokus><span>Lanjutkan</span></button>
        <button type="button" class="bn-btn sekunder" data-aksi="ulang"><span>Ulangi Level</span></button>
        <button type="button" class="bn-btn sekunder" data-aksi="keluar"><span>Kembali ke Peta</span></button>
      </div>`, (aksi) => {
      if (aksi === "lanjut") tutupModal();
      else if (aksi === "ulang") ulangi();
      else if (aksi === "keluar") keluar();
    });
  };
  el("bn-jeda").addEventListener("click", tampilJeda);
  el("bn-keluar").addEventListener("click", tampilJeda);
  const saatTersembunyi = () => { if (document.hidden) tampilJeda(); };
  document.addEventListener("visibilitychange", saatTersembunyi);
  s.lepas.push(() => document.removeEventListener("visibilitychange", saatTersembunyi));

  // ---- soal dari kotak "?" ----
  const huruf = ["A", "B", "C", "D", "E", "F"];
  mesin.onTanya = (indeks) => {
    const q = s.soal[indeks % s.soal.length];
    s.soalAktif = q;
    const opsi = q.pilihan.map((p, i) => `
      <button type="button" class="bn-opsi" data-aksi="jawab" data-i="${i}">
        <span class="bn-opsi-huruf">${huruf[i] || i + 1}</span><span class="bn-opsi-teks">${escapeHtml(p)}</span>
      </button>`).join("");
    bukaModal(`
      <div class="bn-soal-kepala">❓ Soal ${indeks + 1} dari ${mesin.level.jumlahKotak}</div>
      <p class="bn-soal-teks">${escapeHtml(q.teks)}</p>
      <div class="bn-opsi-daftar" id="bn-opsi-daftar">${opsi}</div>
      <div class="bn-umpan" id="bn-umpan" role="status" aria-live="polite"></div>`, (aksi, tombol) => {
      if (aksi === "jawab") jawabSoal(Number(tombol.dataset.i));
      else if (aksi === "lanjut") tutupModal();
    });
  };

  const jawabSoal = (pilih) => {
    const q = s.soalAktif;
    if (!q || mesin.state !== "tanya") return;
    const benar = pilih === q.benar;
    const pesan = mesin.jawab(benar);
    s.soalAktif = null;
    nada(benar ? "item" : "salah", ctx.volumeEfek());
    if (!benar) getar(60);
    modal.querySelectorAll(".bn-opsi").forEach((b, i) => {
      b.disabled = true;
      if (i === q.benar) b.classList.add("benar");
      else if (i === pilih) b.classList.add("salah");
    });
    const umpan = modal.querySelector("#bn-umpan");
    if (umpan) {
      umpan.className = "bn-umpan " + (benar ? "benar" : "salah");
      umpan.innerHTML = `
        <strong>${benar ? "✔ Benar!" : "✖ Kurang tepat."}</strong>
        <span>${escapeHtml(pesan)}</span>
        ${q.penjelasan ? `<small>${escapeHtml(q.penjelasan)}</small>` : ""}
        <button type="button" class="bn-btn" data-aksi="lanjut" data-fokus><span>Lanjut Main</span></button>`;
      umpan.querySelector("[data-aksi]").addEventListener("click", tutupModal);
      umpan.querySelector("[data-fokus]").focus({ preventScroll: true });
    }
  };

  // ---- hasil level ----
  const tampilHasil = () => {
    s.selesaiDitangani = true;
    resetMasukan();
    if (mesin.state === "menang") {
      const bintang = mesin.hitungBintang();
      const bn = dataBoni(ctx);
      bn.bintang[no] = Math.max(bn.bintang[no] || 0, bintang);
      bn.buka = Math.max(bn.buka, Math.min(JUMLAH_LEVEL, no + 1));
      const catatan = catatHasil(ctx, { game: "boni", bintang });
      const lanjutAda = no < JUMLAH_LEVEL;
      const lencana = catatan.lencanaBaru.length
        ? `<div class="gm-hadiah-blok"><h3>🎖️ Lencana Baru!</h3>${catatan.lencanaBaru.map((l) => `<div class="gm-hadiah-item"><span>${escapeHtml(l.nama)}</span></div>`).join("")}</div>` : "";
      const misi = catatan.misiSelesai.length
        ? `<div class="gm-hadiah-blok"><h3>✅ Misi Selesai!</h3>${catatan.misiSelesai.map((m) => `<div class="gm-hadiah-item"><span>${escapeHtml(m.teks)}</span><b>+${m.hadiah} ⭐</b></div>`).join("")}</div>` : "";
      bukaModal(`
        <div class="bn-bintang">${bintangTeks(bintang)}</div>
        <h2 class="bn-modal-judul">Level ${no} Selesai!</h2>
        <div class="bn-statistik">
          <div><span>Soal benar</span><b>${mesin.benar}/${mesin.level.jumlahKotak}</b></div>
          <div><span>Koin</span><b>${mesin.koinDapat}</b></div>
          <div><span>Skor</span><b>${mesin.skor}</b></div>
          <div><span>Nyawa sisa</span><b>${mesin.nyawa}</b></div>
        </div>
        <div class="gm-hadiah-total">+${catatan.bintangDapat + catatan.bonus} ⭐ <small>${catatan.bonus ? `(termasuk bonus misi +${catatan.bonus})` : "bintang diperoleh"}</small></div>
        ${misi}${lencana}
        <div class="bn-modal-tombol">
          ${lanjutAda ? `<button type="button" class="bn-btn" data-aksi="berikut" data-fokus><span>Level ${no + 1} ›</span></button>` : `<p class="gm-catatan" style="text-align:center">🎉 Kamu menamatkan semua level!</p>`}
          <button type="button" class="bn-btn sekunder" data-aksi="ulang"><span>Main Lagi</span></button>
          <button type="button" class="bn-btn sekunder" data-aksi="keluar"><span>Peta Level</span></button>
        </div>`, (aksi) => {
        if (aksi === "berikut") mulaiLevel(no + 1, kontainer, ctx);
        else if (aksi === "ulang") ulangi();
        else if (aksi === "keluar") keluar();
      });
      nada("menang", ctx.volumeEfek());
      ctx.konfeti(bintang >= 3 ? 40 : 24);
    } else {
      nada("mati", ctx.volumeEfek());
      getar(120);
      bukaModal(`
        <div class="bn-bintang">${bintangTeks(0)}</div>
        <h2 class="bn-modal-judul">Nyawa Habis</h2>
        <p class="bn-modal-sub">Jangan menyerah! Jawab soal dengan benar untuk mendapat perisai, power, dan bantuan rintangan.</p>
        <div class="bn-statistik">
          <div><span>Soal benar</span><b>${mesin.benar}/${mesin.level.jumlahKotak}</b></div>
          <div><span>Skor</span><b>${mesin.skor}</b></div>
        </div>
        <div class="bn-modal-tombol">
          <button type="button" class="bn-btn" data-aksi="ulang" data-fokus><span>Coba Lagi</span></button>
          <button type="button" class="bn-btn sekunder" data-aksi="keluar"><span>Peta Level</span></button>
        </div>`, (aksi) => {
        if (aksi === "ulang") ulangi();
        else if (aksi === "keluar") keluar();
      });
    }
  };

  // ---- loop permainan ----
  const jalankan = () => {
    let terakhir = performance.now(), sisa = 0;
    const loop = (t) => {
      if (!s.aktif) return;
      s.raf = requestAnimationFrame(loop);
      sisa += Math.min(50, t - terakhir);
      terakhir = t;
      if (!s.modalTerbuka) {
        while (sisa >= STEP) {
          mesin.tik(masukan);
          sisa -= STEP;
          if (mesin.state !== "main") break;
        }
      } else sisa = 0;
      gambarDunia(c2d, mesin, s.aset, s.k);
      if (!s.selesaiDitangani && (mesin.state === "menang" || mesin.state === "kalah")) tampilHasil();
    };
    s.raf = requestAnimationFrame(loop);
  };

  // ---- muat aset, lalu tampilkan intro ----
  muatAset().then((aset) => {
    if (!s.aktif) return;
    s.aset = aset;
    el("bn-memuat").hidden = true;
    gambarDunia(c2d, mesin, aset, s.k);
    bukaModal(`
      <div class="bn-intro-emoji">${cfg.emoji}</div>
      <h2 class="bn-modal-judul">Level ${no}: ${escapeHtml(cfg.nama)}</h2>
      <p class="bn-modal-sub">Tingkat: <b>${escapeHtml(cfg.kesulitan)}</b> · ${cfg.nyawa} nyawa · ${mesin.level.jumlahKotak} kotak ?</p>
      <ul class="gm-aturan">
        <li>Sundul kotak <b>?</b> dari bawah lalu jawab soalnya.</li>
        <li>Jawaban benar memberi hadiah, jawaban salah tidak.</li>
        <li>Capai bendera di ujung peta!</li>
      </ul>
      <div class="bn-modal-tombol">
        <button type="button" class="bn-btn" data-aksi="mulai" data-fokus><span>Mulai!</span></button>
        <button type="button" class="bn-btn sekunder" data-aksi="keluar"><span>Kembali</span></button>
      </div>`, (aksi) => {
      if (aksi === "mulai") tutupModal();
      else if (aksi === "keluar") keluar();
    });
    jalankan();
  }).catch(() => {
    if (!s.aktif) return;
    el("bn-memuat").hidden = true;
    bukaModal(`
      <h2 class="bn-modal-judul">Gambar game gagal dimuat</h2>
      <p class="bn-modal-sub">Periksa koneksi atau berkas di folder assets/boni-run, lalu coba lagi.</p>
      <div class="bn-modal-tombol">
        <button type="button" class="bn-btn" data-aksi="ulang" data-fokus><span>Coba Lagi</span></button>
        <button type="button" class="bn-btn sekunder" data-aksi="keluar"><span>Kembali</span></button>
      </div>`, (aksi) => { if (aksi === "ulang") ulangi(); else keluar(); });
  });
}
