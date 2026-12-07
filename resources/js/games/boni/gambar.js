// src/games/boni/gambar.js - semua penggambaran Boni Run ke kanvas (dunia + HUD).

import { BARIS, DURASI_POWER, H, KARAKTER, T, TILE } from "./konstanta.js";

const DASAR = ((typeof window !== "undefined" && window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.assetBase) || "/") + "assets/boni-run/";
let janjiAset = null;

/** Muat tiga gambar aset (hanya sekali). Mengembalikan Promise<{tiles, chars, bg}>. */
export function muatAset() {
  if (janjiAset) return janjiAset;
  const muat = (nama) => new Promise((ok, gagal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => gagal(new Error("Gagal memuat " + nama));
    img.src = DASAR + nama;
  });
  janjiAset = Promise.all([muat("tilemap.png"), muat("characters.png"), muat("background.png")])
    .then(([tiles, chars, bg]) => ({ tiles, chars, bg }))
    .catch((err) => { janjiAset = null; throw err; });
  return janjiAset;
}

// Panel latar pada background.png (x awal, lebar): 0 = langit biru, 1 = gurun oranye, 2 = hutan hijau.
const LATAR = [{ x: 0, w: 96, langit: "#dff6f5" }, { x: 96, w: 48, langit: "#fbc97b" }, { x: 144, w: 48, langit: "#7ff0a5" }];

const tile = (c, a, i, x, y, ukuran = T) =>
  c.drawImage(a.tiles, (i % 20) * 18, Math.floor(i / 20) * 18, 18, 18, Math.round(x), Math.round(y), ukuran, ukuran);

function sprite(c, a, i, x, y, balik, sx = 1, sy = 1) {
  c.save();
  c.translate(Math.round(x + T / 2), Math.round(y + T)); // pivot: tengah-bawah
  c.scale(balik ? -sx : sx, sy);
  c.drawImage(a.chars, (i % 9) * 24, Math.floor(i / 9) * 24, 24, 24, -T / 2, -T, T, T);
  c.restore();
}

// ---- Ikon yang digambar lewat kode (tidak ada di paket aset) ----
function ikonPerisai(c, x, y) {
  c.save(); c.translate(x + 12, y + 12);
  c.fillStyle = "#4fc3f7"; c.strokeStyle = "#1b3a5c"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, -12); c.lineTo(11, -8); c.lineTo(10, 3); c.quadraticCurveTo(7, 10, 0, 13);
  c.quadraticCurveTo(-7, 10, -10, 3); c.lineTo(-11, -8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(-6, -7, 4, 9);
  c.restore();
}
function ikonPetir(c, x, y) {
  c.save(); c.translate(x + 12, y + 12);
  c.fillStyle = "#ffd23f"; c.strokeStyle = "#7a4a00"; c.lineWidth = 2; c.lineJoin = "round";
  c.beginPath(); c.moveTo(3, -13); c.lineTo(-8, 2); c.lineTo(-1, 2); c.lineTo(-4, 13); c.lineTo(8, -3); c.lineTo(1, -3); c.closePath();
  c.fill(); c.stroke();
  c.restore();
}

function teks(c, s, x, y, ukuran, warna, rata) {
  c.font = `bold ${ukuran}px monospace`;
  c.textAlign = rata || "center";
  c.fillStyle = "rgba(0,0,0,.5)"; c.fillText(s, x + 2, y + 2);
  c.fillStyle = warna || "#fff"; c.fillText(s, x, y);
}

function angka(c, a, n, x, y) {
  String(n).split("").forEach((d, i) => tile(c, a, TILE.angka0 + Number(d), x + i * 15, y, 18));
}
const lebarAngka = (n) => String(n).length * 15;

// ---- Tanah otomatis: pilih tile tepi kiri/kanan, permukaan, isi, dasar ----
const padatDi = (h, c, r) => c < 0 || c >= h.length || r >= BARIS || r >= h[c];
function indeksTanah(m, c, r) {
  const h = m.tinggi;
  const atas = padatDi(h, c, r - 1), bawah = padatDi(h, c, r + 1), kiri = padatDi(h, c - 1, r), kanan = padatDi(h, c + 1, r);
  const kls = !kiri && !kanan ? 0 : !kiri ? 1 : !kanan ? 3 : 2;
  if (atas) return (bawah ? TILE.isi.buka : TILE.isi.tutup) + kls;
  const tema = m.level.salju !== null && c >= m.level.salju ? "salju" : m.level.tema;
  const set = TILE.tanah[tema] || TILE.tanah.rumput;
  return (bawah ? set.buka : set.tutup) + kls;
}

/**
 * Gambar satu frame penuh.
 * c = konteks kanvas 2D, m = Mesin, a = aset, k = skala piksel (kanvas piksel per satuan logis).
 * Ukuran tampilan logis = m.lebarLayar x m.tinggiLayar; dunia (tinggi H) menempel di dasar tampilan,
 * kelebihan tinggi di atasnya diisi langit.
 */
export function gambarDunia(c, m, a, k = 1) {
  c.setTransform(k, 0, 0, k, 0, 0);
  c.imageSmoothingEnabled = false;
  const { kam, p, frame } = m;
  const LW = m.lebarLayar, LH = m.tinggiLayar, oy = LH - H;

  // Latar belakang berlapis (parallax), menempel di dasar; sisa di atas diisi warna langit
  const panel = LATAR[m.level.bg] || LATAR[0];
  c.fillStyle = panel.langit;
  c.fillRect(0, 0, LW, LH);
  const lebarBg = panel.w * (H / 72), geser = -((kam * 0.2) % lebarBg);
  for (let x = geser; x < LW; x += lebarBg) c.drawImage(a.bg, panel.x, 0, panel.w, 72, Math.round(x), oy, Math.ceil(lebarBg), H);

  c.save();
  const g = m.getar;
  c.translate(-Math.round(kam) + (g ? (Math.random() - 0.5) * g : 0), oy + (g ? (Math.random() - 0.5) * g : 0));

  for (const d of m.dekor) if (d.x > kam - T && d.x < kam + LW) tile(c, a, d.i, d.x, d.y);

  const k0 = Math.max(0, Math.floor(kam / T) - 1), k1 = Math.min(m.tinggi.length - 1, Math.ceil((kam + LW) / T) + 1);
  for (let kol = k0; kol <= k1; kol++) {
    for (let baris = m.tinggi[kol]; baris < BARIS; baris++) tile(c, a, indeksTanah(m, kol, baris), kol * T, baris * T);
  }

  for (const s of m.padat) {
    if (s.jenis === "tanah" || s.x + s.w < kam || s.x > kam + LW) continue;
    if (s.jenis === "kotak") {
      const b = s.pantul ? -Math.sin((s.pantul / 8) * Math.PI) * 6 : 0;
      tile(c, a, s.dipakai ? TILE.kosong : TILE.kotak, s.x, s.y + b);
      if (!s.dipakai) {
        const tx = s.x + T / 2, ty = s.y + b + T / 2 + 8;
        c.font = "bold 24px monospace"; c.textAlign = "center"; c.lineWidth = 4; c.lineJoin = "round";
        c.strokeStyle = "#8a5a00"; c.strokeText("?", tx, ty); c.fillStyle = "#fff"; c.fillText("?", tx, ty);
      }
    } else {
      const n = Math.round(s.w / T);
      for (let i = 0; i < n; i++) tile(c, a, TILE.awan[n === 1 ? 1 : i === 0 ? 0 : i === n - 1 ? 2 : 1], s.x + i * T, s.y - 6);
    }
  }
  for (const h of m.bahaya) tile(c, a, TILE.paku, h.x - 5, h.y + h.h - T + 2);
  for (const sp of m.per) tile(c, a, TILE.per[sp.t > 0 ? 1 : 0], sp.x - 4, sp.y + sp.h - T + 2);

  // Bayangan
  for (const o of [p, ...m.musuh.filter((e) => !e.terbang)]) {
    if (o.mati < 0) continue;
    const gy = m.tanahDi(o.x + o.w / 2, o.y + o.h - 2);
    if (gy > H) continue;
    const k = Math.max(0, 1 - (gy - (o.y + o.h)) / 160);
    c.fillStyle = `rgba(0,0,0,${0.28 * k})`;
    c.beginPath(); c.ellipse(o.x + o.w / 2, gy + 1, (o.w / 2) * (0.6 + 0.4 * k), 3, 0, 0, 7); c.fill();
  }

  m.koin.forEach((k, n) => {
    if (k.dapat || k.x < kam - 30 || k.x > kam + LW) return;
    tile(c, a, TILE.koin[Math.floor(frame / 12 + n) % 2], k.x - 4, k.y - 4, 28);
  });
  for (const i of m.item) tile(c, a, TILE.permata, i.x - 2, i.y - 2 + Math.sin(frame / 8) * 3, 28);

  for (const e of m.musuh) {
    if (e.mati < 0 || e.x < kam - 60 || e.x > kam + LW + 60) continue;
    const bingkai = e.terbang ? KARAKTER.lebah : KARAKTER.slime;
    sprite(c, a, bingkai[Math.floor(frame / (e.terbang ? 8 : 12)) % 2], e.x + e.w / 2 - T / 2, e.y + e.h - T, e.vx > 0, 1, e.mati ? 0.3 : 1);
  }

  if (!(p.kebal > 0 && Math.floor(p.kebal / 4) % 2)) {
    if (p.perisai) { c.strokeStyle = "#7fd4ff"; c.lineWidth = 3; c.beginPath(); c.arc(p.x + p.w / 2, p.y + p.h / 2, 22, 0, 7); c.stroke(); }
    if (p.power > 0) {
      c.strokeStyle = `rgba(255,210,63,${0.6 + 0.3 * Math.sin(frame / 5)})`; c.lineWidth = 3;
      c.beginPath(); c.arc(p.x + p.w / 2, p.y + p.h / 2, p.perisai ? 27 : 22, 0, 7); c.stroke();
    }
    const jalan = p.diTanah && Math.abs(p.vx) > 0.3;
    sprite(c, a, KARAKTER.pemain[jalan ? Math.floor(frame / 6) % 2 : 0], p.x + p.w / 2 - T / 2, p.y + p.h - T + 2, p.hadap < 0, 1 + p.gepeng * 0.03, 1 - p.gepeng * 0.03);
  }

  for (const q of m.partikel) { c.globalAlpha = q.t / 28; c.fillStyle = q.warna; c.fillRect(q.x, q.y, q.r, q.r); }
  c.globalAlpha = 1;
  for (const f of m.popup) {
    const y = f.y - (50 - f.t) * 0.9;
    c.globalAlpha = Math.min(1, f.t / 15);
    if (f.ikon === "perisai") ikonPerisai(c, f.x - 6, y - 24);
    else if (f.ikon === "petir") ikonPetir(c, f.x - 6, y - 24);
    else if (f.ikon === "permata") tile(c, a, TILE.permata, f.x - 8, y - 26, 26);
    else if (f.ikon === "koin") tile(c, a, TILE.koin[0], f.x - 8, y - 26, 26);
    teks(c, f.teks, f.x + (f.ikon ? 34 : 14), y - 6, 14);
    c.globalAlpha = 1;
  }
  c.restore();

  // HUD (di bawah bilah tombol atas; lebarnya dibatasi agar tidak melebar di layar desktop)
  const hw = Math.min(LW - 12, 348), hx = (LW - hw) / 2, ht = m.margenAtas + 6;
  c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.roundRect(hx, ht, hw, 32, 12); c.fill();
  tile(c, a, TILE.koin[0], hx + 6, ht + 4, 24); tile(c, a, TILE.kali, hx + 30, ht + 7, 18); angka(c, a, m.koinDapat, hx + 46, ht + 7);
  angka(c, a, m.skor, hx + (hw - lebarAngka(m.skor)) / 2, ht + 7);
  tile(c, a, TILE.jantung, hx + hw - 86, ht + 4, 24); tile(c, a, TILE.kali, hx + hw - 60, ht + 7, 18); angka(c, a, Math.max(0, m.nyawa), hx + hw - 44, ht + 7);

  c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.roundRect(hx, ht + 36, 196, 22, 10); c.fill();
  teks(c, `Level ${m.cfg.no}  ·  Soal ${m.benar}/${m.level.jumlahKotak}`, hx + 8, ht + 52, 12, "#fff", "left");
  let x = hx + hw - 8;
  if (p.perisai) { ikonPerisai(c, x - 24, ht + 34); x -= 30; }
  if (p.power > 0) {
    ikonPetir(c, x - 24, ht + 34);
    c.fillStyle = "rgba(0,0,0,.45)"; c.fillRect(x - 78, ht + 43, 50, 6);
    c.fillStyle = "#ffd23f"; c.fillRect(x - 78, ht + 43, 50 * (p.power / DURASI_POWER), 6);
  }
}
