// src/games/boni/mesin.js
// Logika Boni Run: fisika, tabrakan, musuh, kotak "?" (pertanyaan), hadiah, skor. Tidak menggambar apa pun.
//
// Alur kotak "?": pemain menyundul kotak -> state "tanya" (game berhenti) -> UI menampilkan soal ->
// UI memanggil jawab(benar) -> hadiah diberikan bila benar -> state kembali "main".

import { DURASI_POWER, FISIKA, H, PEMAIN, T } from "./konstanta.js";
import { bangunLevel } from "./peta.js";
import { bunyi } from "./suara.js";

const tumpang = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const DEBU = "#e8d9b5";

export class Mesin {
  constructor(cfg) {
    this.cfg = cfg;
    this.volume = 1; // diisi UI (volume efek pemain)
    this.onTanya = null; // dipanggil dengan nomor kotak saat pemain menyundul kotak "?"
    this.reset();
  }

  /** Mulai ulang level dari awal. */
  reset() {
    const l = bangunLevel(this.cfg);
    this.level = l;
    this.padat = l.padat; this.koin = l.koin; this.musuh = l.musuh; this.item = l.item;
    this.bahaya = l.bahaya; this.per = l.per; this.dekor = l.dekor; this.tinggi = l.tinggi;
    this.partikel = []; this.popup = [];
    this.state = "main"; // main | tanya | menang | kalah
    this.kotakAktif = null;
    this.lebarLayar = 360; this.tinggiLayar = H; this.margenAtas = 0; // diatur UI sesuai layar
    this.kam = 0; this.skor = 0; this.koinDapat = 0; this.nyawa = this.cfg.nyawa;
    this.benar = 0; this.salah = 0; this.getar = 0; this.frame = 0;
    this.titikPeriksa = 40;
    this.lahir();
    this.aturKamera();
  }

  lahir() {
    const kol = Math.floor(this.titikPeriksa / T);
    this.p = {
      x: this.titikPeriksa, y: this.tinggi[kol] * T - PEMAIN.h, w: PEMAIN.w, h: PEMAIN.h, vx: 0, vy: 0,
      diTanah: true, hadap: 1, perisai: false, power: 0, kebal: 90, coyote: 6, lompatTahan: true, gepeng: 0
    };
  }

  tik(masukan) { this.frame++; if (this.state === "main") this.perbarui(masukan); }

  /** Tinggi tanah/platform terdekat di bawah titik (untuk bayangan). */
  tanahDi(x, y) {
    let m = Infinity;
    for (const s of this.padat) if (x >= s.x && x < s.x + s.w && s.y >= y - 1 && s.y < m) m = s.y;
    return m;
  }

  /** Bintang 1-3 berdasarkan banyaknya soal yang dijawab benar dibanding seluruh kotak. */
  hitungBintang() {
    const total = Math.max(1, this.level.jumlahKotak);
    const r = this.benar / total;
    return r >= 0.8 ? 3 : r >= 0.5 ? 2 : 1;
  }

  // ---------------- bantu ----------------
  _bunyi(f, d, t, v, a) { bunyi(f, d, t, v, a, this.volume); }
  _tabrak(r) { return this.padat.find((s) => s.jenis !== "awan" && tumpang(r, s)); }
  _titikPadat(x, y) { return this.padat.some((s) => x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h); }
  _puff(x, y, n, warna) {
    for (let i = 0; i < n; i++) this.partikel.push({ x, y, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 2, t: 28, r: 2 + Math.random() * 2, warna });
  }
  _popup(x, y, teks, ikon) { this.popup.push({ x, y, teks, ikon: ikon || null, t: 50 }); }

  _mati() {
    this.nyawa--;
    this._bunyi(300, 0.5, "triangle", 0.09, 60);
    if (this.nyawa <= 0) { this.state = "kalah"; return; }
    this.lahir();
  }
  _terluka() {
    this.getar = 8;
    this._bunyi(200, 0.3, "sawtooth", 0.08, 60);
    if (this.p.perisai) { this.p.perisai = false; this.p.kebal = 90; } else this._mati();
  }

  // ---------------- kotak "?" ----------------
  _ketuk(k) {
    if (k.dipakai || this.state !== "main") return;
    k.pantul = 8;
    this._bunyi(250, 0.1, "square", 0.06, 500);
    if (!this.onTanya) { k.dipakai = true; return; }
    this.state = "tanya";
    this.kotakAktif = k;
    this.onTanya(k.indeks);
  }

  /**
   * Dipanggil UI setelah pemain menjawab. Mengembalikan teks hadiah untuk ditampilkan.
   * @param {boolean} benar
   */
  jawab(benar) {
    const k = this.kotakAktif;
    if (this.state !== "tanya" || !k) return "";
    k.dipakai = true;
    this.kotakAktif = null;
    this.state = "main";
    this.p.kebal = Math.max(this.p.kebal, 30);
    if (!benar) {
      this.salah++;
      this.getar = 4;
      this._bunyi(220, 0.25, "sawtooth", 0.06, 120);
      return "Belum tepat, kotak ini tidak memberi hadiah.";
    }
    this.benar++;
    this.skor += 250;
    return this._hadiah(k);
  }

  _hadiah(k) {
    const p = this.p, cx = k.x + T / 2, ay = k.y - 8;
    this._puff(cx, k.y, 12, "#ffe066");
    this._bunyi(700, 0.35, "triangle", 0.08, 1400);
    switch (k.hadiah) {
      case "coins":
        this.koinDapat += 5; this.skor += 500; this._popup(k.x, ay, "+5 KOIN", "koin");
        return "Hadiah: +5 koin!";
      case "diamond":
        this.skor += 1000; this._popup(k.x, ay, "+1000", "permata");
        return "Hadiah: diamond! +1000 skor.";
      case "shield":
        p.perisai = true; this.skor += 300; this._popup(k.x, ay, "PERISAI!", "perisai");
        return "Hadiah: perisai! Menahan satu serangan.";
      case "power":
        p.power = DURASI_POWER; this.skor += 300; this._popup(k.x, ay, "POWER!", "petir");
        return "Hadiah: power super! Lompat lebih tinggi dan lari lebih cepat selama 12 detik.";
      case "clear": {
        const n = this._mudahkan();
        if (n > 0) { this._popup(k.x, ay, "AMAN!", "perisai"); return `Hadiah: ${n} rintangan di depanmu disingkirkan!`; }
        this.koinDapat += 3; this.skor += 300; this._popup(k.x, ay, "+3 KOIN", "koin");
        return "Hadiah: tidak ada rintangan dekat, jadi kamu mendapat +3 koin.";
      }
      default:
        this.koinDapat += 1; this.skor += 100; this._popup(k.x, ay, "+100", "koin");
        return "Hadiah: +1 koin.";
    }
  }

  /** Singkirkan hingga 3 rintangan (musuh/paku) terdekat di depan pemain. Mengembalikan jumlahnya. */
  _mudahkan() {
    const p = this.p;
    const dekat = (o) => o.x > p.x - 30 && o.x < p.x + 14 * T;
    const calon = [
      ...this.musuh.filter((e) => e.mati >= 0 && dekat(e)).map((o) => ({ o, musuh: true })),
      ...this.bahaya.filter(dekat).map((o) => ({ o, musuh: false }))
    ].sort((a, b) => a.o.x - b.o.x).slice(0, 3);
    calon.forEach(({ o, musuh }) => {
      this._puff(o.x + o.w / 2, o.y + o.h / 2, 10, "#ffffff");
      if (musuh) o.mati = -1;
      else this.bahaya.splice(this.bahaya.indexOf(o), 1);
    });
    return calon.length;
  }

  // ---------------- pembaruan per frame ----------------
  perbarui(inp) {
    const p = this.p, F = FISIKA;
    const kuat = p.power > 0;
    const lompatV = F.lompat * (kuat ? 1.1 : 1), maks = F.maks * (kuat ? 1.2 : 1);
    if (kuat) p.power--;

    const arah = (inp.kanan ? 1 : 0) - (inp.kiri ? 1 : 0);
    if (arah) { p.vx += arah * F.akselerasi; p.hadap = arah; } else p.vx *= F.gesek;
    p.vx = Math.max(-maks, Math.min(maks, p.vx));
    if (Math.abs(p.vx) < 0.05) p.vx = 0;

    if (inp.lompat && !p.lompatTahan && p.coyote > 0) {
      p.vy = lompatV; p.coyote = 0; p.lompatTahan = true; p.gepeng = -5;
      this._bunyi(380, 0.16, "square", 0.05, 760); this._puff(p.x + p.w / 2, p.y + p.h, 4, DEBU);
    }
    if (!inp.lompat) { p.lompatTahan = false; if (p.vy < F.potong) p.vy = F.potong; }
    p.vy = Math.min(p.vy + F.gravitasi, F.jatuhMaks);

    p.x += p.vx;
    let s = this._tabrak(p);
    if (s) { p.x = p.vx > 0 ? s.x - p.w : s.x + s.w; p.vx = 0; }

    const bawahLama = p.y + p.h;
    p.y += p.vy;
    p.diTanah = false;
    s = this._tabrak(p);
    if (!s && p.vy > 0) s = this.padat.find((c) => c.jenis === "awan" && tumpang(p, c) && bawahLama <= c.y + 1);
    if (s) {
      if (p.vy > 0) {
        if (p.vy > 5) { p.gepeng = 5; this._puff(p.x + p.w / 2, s.y, 6, DEBU); }
        p.y = s.y - p.h; p.diTanah = true;
      } else {
        p.y = s.y + s.h;
        if (s.jenis === "kotak") this._ketuk(s);
      }
      p.vy = 0;
    }

    for (const sp of this.per) {
      if (sp.t > 0) sp.t--;
      if (!sp.t && tumpang(p, sp) && p.y + p.h <= sp.y + sp.h + 2) {
        p.vy = F.per; sp.t = 14; p.diTanah = false; p.gepeng = -6;
        this._bunyi(260, 0.25, "square", 0.06, 900); this._puff(sp.x + 14, sp.y + sp.h, 6, "#ffffff");
      }
    }
    for (const h of this.bahaya) {
      if (!p.kebal && tumpang(p, h)) { this._terluka(); p.vy = -8; break; }
    }
    p.coyote = p.diTanah ? 6 : p.coyote - 1;
    p.gepeng *= 0.82;
    if (p.diTanah && Math.abs(p.vx) > 2 && this.frame % 6 === 0) this._puff(p.x + p.w / 2, p.y + p.h, 1, DEBU);
    if (p.x < 0) p.x = 0;
    if (p.kebal > 0) p.kebal--;
    if (this.state !== "main") return; // _terluka/_ketuk bisa mengubah state

    const periksaX = this.level.titikPeriksaX;
    if (p.x > periksaX && this.titikPeriksa < periksaX) this.titikPeriksa = periksaX;
    this.getar = Math.max(0, this.getar - 0.5);
    this.padat.forEach((b) => { if (b.pantul) b.pantul--; });

    for (const e of this.musuh) {
      if (e.mati < 0) continue;
      if (e.mati > 0) { if (--e.mati === 0) e.mati = -1; continue; }
      e.x += e.vx;
      if (e.terbang) {
        if (Math.abs(e.x - e.terbang.x0) > e.terbang.jarak) e.vx = -e.vx;
        e.y = e.terbang.y0 + Math.sin(this.frame / 18 + e.terbang.x0) * 16;
      } else {
        const depan = e.vx > 0 ? e.x + e.w + 2 : e.x - 2;
        if (this._tabrak(e) || !this._titikPadat(depan, e.y + e.h + 4)) { e.x -= e.vx; e.vx = -e.vx; }
      }
      if (tumpang(p, e)) {
        if (p.vy > 0 && p.y + p.h - p.vy <= e.y + 10) {
          e.mati = 20; p.vy = -7; this.skor += 200; this._popup(e.x, e.y, "+200");
          this._puff(e.x + 13, e.y + 18, 10, "#6ec1ff"); this._bunyi(300, 0.12, "square", 0.07, 90); this.getar = 4;
        } else if (!p.kebal) { this._terluka(); if (this.state !== "main") return; }
      }
    }
    for (const c of this.koin) {
      if (!c.dapat && tumpang(p, c)) {
        c.dapat = true; this.koinDapat++; this.skor += 100;
        this._puff(c.x + 10, c.y + 10, 6, "#ffe066"); this._bunyi(900, 0.12, "square", 0.04, 1500);
      }
    }
    this.item = this.item.filter((i) => {
      if (!tumpang(p, i)) return true;
      this.skor += 1000; this._popup(i.x, i.y, "+1000", "permata");
      this._puff(i.x + 12, i.y + 12, 14, "#7fd4ff"); this._bunyi(500, 0.35, "triangle", 0.08, 1200);
      return false;
    });
    this.popup = this.popup.filter((f) => --f.t > 0);
    this.partikel = this.partikel.filter((q) => { q.x += q.vx; q.y += q.vy; q.vy += 0.08; return --q.t > 0; });

    if (p.y > H + 40) this._mati();
    if (this.state === "main" && p.x + p.w >= this.level.flagKol * T + 6) {
      this.state = "menang";
      this._bunyi(660, 0.5, "triangle", 0.08, 1320);
    }
    this.aturKamera();
  }

  /** Kamera mengikuti pemain; dipanggil tiap frame dan saat ukuran layar berubah. */
  aturKamera() {
    const maks = Math.max(0, this.level.kolom * T - this.lebarLayar);
    this.kam = Math.max(0, Math.min(this.p.x - this.lebarLayar * 0.4, maks));
  }
}
