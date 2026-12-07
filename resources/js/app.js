// src/app.js
// Logika Utama Aplikasi Merakit PC Edukasi
// Murni JavaScript (Vanilla), Offline-First, Bebas Ketergantungan Eksternal, Aman XSS

import { SVG_ICONS, ikonInline } from "./ui/icons.js";
import { ambilAvatarSvg } from "./ui/avatars.js";
import { htmlKartuProfil } from "./ui/kartu-profil.js";
import { tampilkanKonfeti } from "./ui/konfeti.js";
import { buatAnimasiPesawat } from "./ui/animasi-pesawat.js";
import "./ui/gambar.js";
import { escapeHtml } from "./utils/html.js";
import { renderGame, hentikanGame } from "./games/index.js";

(function () {
  "use strict";

  // =========================================================================
  // 1. MANAJEMEN PENYIMPANAN DATA (LOCALSTORAGE DENGAN FALLBACK MEMORI)
  // =========================================================================
  let dataPemain = null;
  let penyimpananTersedia = true;

  // Struktur State Awal sesuai Bagian B Dokumen Spesifikasi
  function buatStateAwal() {
    return {
      versi: (window.CONFIG && window.CONFIG.VERSI_DATA) || 1,
      profil: {
        nama: "Guest",
        avatar: "cowok1",
        jenjang: "smp", // Bawaan sebelum dipilih: SMP, Kelas 7 (Bagian 1.d)
        kelas: 7
      },
      pengaturan: {
        volBacksound: (window.CONFIG && window.CONFIG.AUDIO.bawaanVolBacksound) || 0.6,
        volKlik: (window.CONFIG && window.CONFIG.AUDIO.bawaanVolKlik) || 0.8
      },
      skor: {
        smp: {
          easy: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          normal: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          hard: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 }
        },
        sma: {
          easy: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          normal: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          hard: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 }
        },
        smk: {
          easy: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          normal: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 },
          hard: { tertinggi: 0, maks: 15000, benar: 0, salah: 0, percobaan: 0 }
        }
      },
      antrean: [] // [ { jenjang, level, skor, waktu, status: "menunggu"|"tersinkron" } ]
    };
  }

  // Muat data dari localStorage dengan pelindung try/catch
  function muatDataPemain() {
    const kunci = (window.CONFIG && window.CONFIG.KUNCI_STORAGE) || "rakitpc_data";
    try {
      const tersimpan = localStorage.getItem(kunci);
      if (tersimpan) {
        dataPemain = JSON.parse(tersimpan);
        // Validasi struktur jika ada penambahan kolom di masa depan
        if (!dataPemain.skor) dataPemain.skor = buatStateAwal().skor;
        // Data lama (sebelum jenjang SMK ada): lengkapi jenjang yang belum tercatat
        const skorAwal = buatStateAwal().skor;
        Object.keys(skorAwal).forEach((j) => { if (!dataPemain.skor[j]) dataPemain.skor[j] = skorAwal[j]; });
        if (!dataPemain.antrean) dataPemain.antrean = [];
        return;
      }
    } catch (err) {
      console.warn("localStorage tidak dapat diakses (mode fallback memori aktif):", err);
      penyimpananTersedia = false;
      tampilkanPeringatanStorage();
    }
    dataPemain = buatStateAwal();
    simpanDataPemain();
  }

  // Simpan data ke localStorage & sinkronkan ke server Laravel (debounced)
  let timerSinkronServer = null;
  function jadwalkanSinkronServer() {
    if (!window.LayananData || typeof window.LayananData.simpanPemain !== "function") return;
    if (timerSinkronServer) clearTimeout(timerSinkronServer);
    timerSinkronServer = setTimeout(() => {
      const key = window.LayananData.ambilPlayerKey ? window.LayananData.ambilPlayerKey() : "plr_guest";
      window.LayananData.simpanPemain(key, dataPemain);
    }, 400);
  }

  function muatDariServerLaravel() {
    if (!window.LayananData || typeof window.LayananData.muatPemain !== "function") return;
    const key = window.LayananData.ambilPlayerKey ? window.LayananData.ambilPlayerKey() : "plr_guest";
    window.LayananData.muatPemain(key).then((serverData) => {
      if (serverData && serverData.profil) {
        const lokalKosong = dataPemain.profil.nama === "Guest" && !dataPemain.game;
        if (lokalKosong) {
          dataPemain = { ...buatStateAwal(), ...serverData };
          try {
            if (penyimpananTersedia) {
              const kunci = (window.CONFIG && window.CONFIG.KUNCI_STORAGE) || "rakitpc_data";
              localStorage.setItem(kunci, JSON.stringify(dataPemain));
            }
          } catch (e) {}
          perbaruiNavbar();
        }
      } else {
        jadwalkanSinkronServer();
      }
    });
  }

  function simpanDataPemain() {
    const kunci = (window.CONFIG && window.CONFIG.KUNCI_STORAGE) || "rakitpc_data";
    try {
      if (penyimpananTersedia) {
        localStorage.setItem(kunci, JSON.stringify(dataPemain));
      }
    } catch (err) {
      console.warn("Gagal menyimpan ke localStorage:", err);
      penyimpananTersedia = false;
      tampilkanPeringatanStorage();
    }
    perbaruiNavbar();
    jadwalkanSinkronServer();
  }

  function tampilkanPeringatanStorage() {
    tampilkanToast("Peringatan: Data tidak bisa disimpan permanen di perangkat ini.");
  }

  // =========================================================================
  // 2. SISTEM SUARA (AUDIO MANAGER & WEB AUDIO API SYNTHESIZER FALLBACK)
  // =========================================================================
  const AudioManager = {
    audioContext: null,
    audioBacksound: null,
    audioKlik: null,
    synthInterval: null,
    isMutedBacksound: false,
    isMutedKlik: false,
    sedangDiputar: false,
    penjedaEksternal: new Set(),

    inisialisasi() {
      // Inisialisasi Audio Element HTML5
      const configAudio = (window.CONFIG && window.CONFIG.AUDIO) || {};
      try {
        this.audioBacksound = new Audio(configAudio.fileBacksound || "assets/audio/backsound.mp3");
        this.audioBacksound.loop = true;
        this.audioBacksound.volume = dataPemain.pengaturan.volBacksound;

        this.audioKlik = new Audio(configAudio.fileKlik || "assets/audio/klik.mp3");
        this.audioKlik.volume = dataPemain.pengaturan.volKlik;
      } catch (e) {
        console.log("Audio HTML5 element ditangani fallback.");
      }

      // Deteksi visibilitas tab: Backsound dipause saat tab diminimalkan (Bagian D)
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.pauseBacksound();
        } else {
          if (this.sedangDiputar && this.penjedaEksternal.size === 0) {
            this.playBacksound();
          }
        }
      });
    },

    // Aktifkan Audio Context setelah interaksi pengguna pertama (Layar Pembuka)
    aktifkanAudioContext() {
      if (!this.audioContext) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.audioContext = new AudioCtx();
        }
      }
      if (this.audioContext && this.audioContext.state === "suspended") {
        this.audioContext.resume();
      }
    },

    jedaUntukEksternal(sumber = "game") {
      this.penjedaEksternal.add(sumber);
      this.pauseBacksound();
    },

    lanjutDariEksternal(sumber = "game") {
      if (!this.penjedaEksternal.has(sumber)) return;
      this.penjedaEksternal.delete(sumber);
      if (this.penjedaEksternal.size === 0 && this.sedangDiputar && !document.hidden) {
        this.playBacksound();
      }
    },

    playBacksound() {
      this.sedangDiputar = true;
      if (this.penjedaEksternal.size > 0) return;
      const vol = dataPemain.pengaturan.volBacksound;
      if (vol <= 0) return;

      if (this.audioBacksound) {
        this.audioBacksound.volume = vol;
        const janji = this.audioBacksound.play();
        if (janji !== undefined) {
          janji.catch(() => {
            // Jika file mp3 tidak ada atau gagal diputar, gunakan synthesizer Web Audio bawaan
            this.mulaiSynthBacksound();
          });
        }
      } else {
        this.mulaiSynthBacksound();
      }
    },

    pauseBacksound() {
      if (this.audioBacksound) {
        try { this.audioBacksound.pause(); } catch (e) {}
      }
      this.hentikanSynthBacksound();
    },

    // Synthesizer Web Audio API: Nada synth ambient lembut futuristik
    mulaiSynthBacksound() {
      if (this.synthInterval || !this.audioContext) return;
      const notes = [220, 261.63, 329.63, 392, 440]; // Am7 chord arpeggio
      let noteIndex = 0;

      this.synthInterval = setInterval(() => {
        if (!this.sedangDiputar || dataPemain.pengaturan.volBacksound <= 0) return;
        try {
          const osc = this.audioContext.createOscillator();
          const gain = this.audioContext.createGain();
          const freq = notes[noteIndex % notes.length];
          noteIndex++;

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

          const maxGain = dataPemain.pengaturan.volBacksound * 0.08;
          gain.gain.setValueAtTime(0, this.audioContext.currentTime);
          gain.gain.linearRampToValueAtTime(maxGain, this.audioContext.currentTime + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + 1.8);

          osc.connect(gain);
          gain.connect(this.audioContext.destination);

          osc.start();
          osc.stop(this.audioContext.currentTime + 1.8);
        } catch (e) {}
      }, 1200);
    },

    hentikanSynthBacksound() {
      if (this.synthInterval) {
        clearInterval(this.synthInterval);
        this.synthInterval = null;
      }
    },

    // Efek Suara Klik (HTML5 Audio atau Web Audio Chirp)
    playKlik() {
      const vol = dataPemain.pengaturan.volKlik;
      if (vol <= 0) return;

      if (this.audioKlik) {
        try {
          this.audioKlik.volume = vol;
          this.audioKlik.currentTime = 0;
          const promise = this.audioKlik.play();
          if (promise) {
            promise.catch(() => this.playSynthKlik(vol));
          }
        } catch (e) {
          this.playSynthKlik(vol);
        }
      } else {
        this.playSynthKlik(vol);
      }
    },

    playSynthKlik(vol) {
      if (!this.audioContext) return;
      try {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, this.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, this.audioContext.currentTime + 0.05);

        gain.gain.setValueAtTime(vol * 0.15, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(this.audioContext.destination);

        osc.start();
        osc.stop(this.audioContext.currentTime + 0.05);
      } catch (e) {}
    },

    setVolumeBacksound(nilai) {
      dataPemain.pengaturan.volBacksound = parseFloat(nilai);
      if (this.audioBacksound) {
        this.audioBacksound.volume = dataPemain.pengaturan.volBacksound;
      }
      if (dataPemain.pengaturan.volBacksound <= 0) {
        this.pauseBacksound();
      } else if (this.sedangDiputar) {
        this.playBacksound();
      }
      simpanDataPemain();
    },

    setVolumeKlik(nilai) {
      dataPemain.pengaturan.volKlik = parseFloat(nilai);
      if (this.audioKlik) {
        this.audioKlik.volume = dataPemain.pengaturan.volKlik;
      }
      simpanDataPemain();
    }
  };

  // =========================================================================
  // 3. IKON & AVATAR HARDWARE PC (SVG INLINE MURNI)
  // =========================================================================




  // =========================================================================
  // 4. PEMBARUAN NAVBAR & STATUS PEMAIN
  // =========================================================================
  function perbaruiNavbar() {
    const avatarEl = document.getElementById("nav-avatar-icon");
    const namaEl = document.getElementById("nav-nama-pemain");
    const metaEl = document.getElementById("nav-meta-pemain");
    const poinEl = document.getElementById("nav-poin-angka");

    if (!avatarEl || !namaEl || !metaEl || !poinEl) return;

    // Foto profil & nama (WAJIB textContent untuk keamanan XSS)
    avatarEl.innerHTML = ambilAvatarSvg(dataPemain.profil.avatar);
    namaEl.textContent = dataPemain.profil.nama;

    const labelJenjang = labelJenjangDari(dataPemain.profil.jenjang);
    metaEl.textContent = `${labelJenjang} · Kelas ${dataPemain.profil.kelas}`;

    // Hitung total poin tertinggi pada jenjang yang aktif
    const skorJenjang = dataPemain.skor[dataPemain.profil.jenjang] || {};
    const totalPoin = (skorJenjang.easy ? skorJenjang.easy.tertinggi : 0) +
                      (skorJenjang.normal ? skorJenjang.normal.tertinggi : 0) +
                      (skorJenjang.hard ? skorJenjang.hard.tertinggi : 0);

    // Format angka gaya Indonesia dengan toLocaleString("id-ID") (contoh: 35.000)
    poinEl.textContent = Number(totalPoin).toLocaleString("id-ID");
  }

  function perbaruiIndikatorOnline() {
    const el = document.getElementById("nav-status-online");
    const isOnline = window.LayananData ? window.LayananData.cekOnline() : navigator.onLine;

    if (el) {
      if (isOnline) {
        el.className = "badge-status-online";
        el.innerHTML = `<span class="titik-status"></span><span>Online</span>`;
      } else {
        el.className = "badge-status-online offline";
        el.innerHTML = `<span class="titik-status"></span><span>Offline</span>`;
      }
    }
  }

  // =========================================================================
  // 5. TOAST NOTIFIKASI
  // =========================================================================
  let toastTimer = null;
  function tampilkanToast(pesan) {
    const el = document.getElementById("toast-notifikasi");
    if (!el) return;
    el.textContent = pesan;
    el.classList.add("muncul");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("muncul");
    }, 3200);
  }

  // =========================================================================
  // 6. ROUTER SINGLE PAGE (HASH ROUTING DENGAN DUKUNGAN TOMBOL BACK HP)
  // =========================================================================
  // Jembatan antara app.js dan modul mini game (src/games/)
  const konteksGame = {
    data: () => dataPemain,
    simpan: () => simpanDataPemain(),
    toast: (pesan) => tampilkanToast(pesan),
    konfeti: (n) => tampilkanKonfeti(n),
    profil: () => dataPemain.profil,
    volumeEfek: () => dataPemain.pengaturan.volKlik,
    volumeMusik: () => dataPemain.pengaturan.volBacksound,
    jedaMusikUtama: (sumber = "game") => AudioManager.jedaUntukEksternal(sumber),
    lanjutMusikUtama: (sumber = "game") => AudioManager.lanjutDariEksternal(sumber),
    fotoUrl: (dasar) => fotoUrl(dasar),
    materiAktif: () => {
      const m = (window.MATERI && window.MATERI[dataPemain.profil.jenjang]) || {};
      const kelas = dataPemain.profil.kelas;
      const saring = (daftar) => {
        const hasil = filterBerdasarkanKelas(daftar || [], kelas);
        return hasil.length >= 2 ? hasil : daftar || [];
      };
      return { alat: saring(m.alat), bahan: saring(m.bahan), langkah: saring(m.langkah) };
    }
  };

  let ruteSekarang = "#/beranda";
  let videoObjectUrlAktif = null;

  function bersihkanVideoPerangkat() {
    if (videoObjectUrlAktif) {
      URL.revokeObjectURL(videoObjectUrlAktif);
      videoObjectUrlAktif = null;
    }
  }

  function hitungSkorMaksLevel(jenjang, kelas, level) {
    const bankJenjang = (window.SOAL && window.SOAL[jenjang]) || {};
    const bankLevel = bankJenjang[level] || { pg: [], esai: [] };
    const aturan = (window.CONFIG && window.CONFIG.ATURAN_SKOR) || {};
    const targetPG = aturan.targetJumlahPG || 10;
    const targetEsai = aturan.targetJumlahEsai || 3;
    const poinPG = aturan.poinPerPG || 1000;
    const poinEsai = aturan.poinPerEsai || 2000;
    const jmlPG = Math.min(filterBerdasarkanKelas(bankLevel.pg, kelas).filter(soalSiapDipakai).length, targetPG);
    const jmlEsai = Math.min(filterBerdasarkanKelas(bankLevel.esai, kelas).filter(soalSiapDipakai).length, targetEsai);
    return (jmlPG * poinPG) + (jmlEsai * poinEsai);
  }

  function hitungTotalSkorMaks(jenjang, kelas) {
    return ["easy", "normal", "hard"].reduce((sum, lvl) => sum + hitungSkorMaksLevel(jenjang, kelas, lvl), 0);
  }

  function parseHash() {
    const hash = window.location.hash || "#/beranda";
    const bagian = hash.replace(/^#\/?/, "").split("/");
    return {
      hashUtuh: hash,
      halaman: bagian[0] || "beranda",
      subHalaman: bagian[1] || "",
      aksi: bagian[2] || ""
    };
  }

  // Penanda: perpindahan halaman dilakukan oleh kode (bukan tombol Back pemain).
  // Mengubah location.hash memicu "popstate" lalu "hashchange"; pengaman tombol Back
  // di bawah harus bisa membedakannya, kalau tidak, akhir kuis dianggap "keluar kuis".
  let navigasiProgramMenunggu = false;

  function navigasiKe(hashBaru) {
    if (window.location.hash !== hashBaru) navigasiProgramMenunggu = true;
    window.location.hash = hashBaru;
  }

  // Tangani perubahan hash & rendering view
  function tanganiRute() {
    const rute = parseHash();
    ruteSekarang = rute.hashUtuh;

    // Hentikan timer/aksi & musik mini game bila pemain berpindah halaman
    hentikanGame(konteksGame);
    if (rute.halaman !== "materi" || rute.subHalaman !== "video") {
      bersihkanVideoPerangkat();
      AudioManager.lanjutDariEksternal("video");
    }

    // Bersihkan kelas mode kuis jika bukan di halaman soal main
    if (rute.halaman !== "soal" || rute.aksi !== "main") {
      document.body.classList.remove("mode-kuis-aktif");
      KuisEngine.hentikanTimer();
    }

    // Perbarui tab aktif di footer
    perbaruiTabFooter(rute.halaman);

    const kontainer = document.getElementById("konten-utama");
    if (!kontainer) return;

    // Tutup lightbox jika terbuka
    tutupLightbox();

    switch (rute.halaman) {
      case "beranda":
        renderBeranda(kontainer);
        break;
      case "materi":
        if (rute.subHalaman === "alat") {
          renderMateriSlide(kontainer, "alat");
        } else if (rute.subHalaman === "bahan") {
          renderMateriSlide(kontainer, "bahan");
        } else if (rute.subHalaman === "topik") {
          renderMateriSlide(kontainer, "topik");
        } else if (rute.subHalaman === "langkah") {
          renderMateriLangkah(kontainer);
        } else if (rute.subHalaman === "video") {
          renderMateriVideo(kontainer);
        } else {
          renderMateriMenu(kontainer);
        }
        break;
      case "soal":
        if (rute.subHalaman && rute.aksi === "info") {
          renderKuisInfo(kontainer, rute.subHalaman);
        } else if (rute.subHalaman && rute.aksi === "main") {
          renderKuisMain(kontainer, rute.subHalaman);
        } else if (rute.subHalaman && rute.aksi === "hasil") {
          renderKuisHasil(kontainer, rute.subHalaman);
        } else if (rute.subHalaman && rute.aksi === "tinjau") {
          renderKuisTinjau(kontainer, rute.subHalaman);
        } else {
          renderSoalMenu(kontainer);
        }
        break;
      case "game":
        renderGame(kontainer, rute, konteksGame);
        break;
      case "skor":
        renderPapanSkor(kontainer);
        break;
      default:
        navigasiKe("#/beranda");
        break;
    }

    // Scroll ke atas setiap ganti rute
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function perbaruiTabFooter(halamanAktif) {
    const tabs = document.querySelectorAll(".tab-nav");
    tabs.forEach(tab => {
      const dataHalaman = tab.getAttribute("data-page");
      if (dataHalaman === halamanAktif) {
        tab.classList.add("aktif");
      } else {
        tab.classList.remove("aktif");
      }
    });
  }

  // =========================================================================
  // 7. RENDER HALAMAN BERANDA
  // =========================================================================
  function renderBeranda(kontainer) {
    const jenjangAktif = dataPemain.profil.jenjang;
    const kelasAktif = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjangAktif);
    const skorObj = dataPemain.skor[jenjangAktif] || {};

    const totalSkor = (skorObj.easy ? skorObj.easy.tertinggi : 0) +
                      (skorObj.normal ? skorObj.normal.tertinggi : 0) +
                      (skorObj.hard ? skorObj.hard.tertinggi : 0);
    const totalSkorMaks = hitungTotalSkorMaks(jenjangAktif, kelasAktif) || 45000;

    // Ambil materi untuk statistik
    const materiJenjang = (window.MATERI && window.MATERI[jenjangAktif]) || { alat: [], bahan: [], langkah: [] };
    const jmlAlat = filterBerdasarkanKelas(materiJenjang.alat, kelasAktif).length;
    const jmlBahan = filterBerdasarkanKelas(materiJenjang.bahan, kelasAktif).length;
    const jmlLangkah = filterBerdasarkanKelas(materiJenjang.langkah, kelasAktif).length;
    const jmlTopik = filterBerdasarkanKelas(materiJenjang.topik, kelasAktif).length;
    const jmlVideo = filterBerdasarkanKelas((window.MATERI_VIDEO && window.MATERI_VIDEO[jenjangAktif]) || [], kelasAktif).length;

    kontainer.innerHTML = `
      <section class="hero-beranda">
        <span class="hero-tag">Simulasi Edukatif Merakit Komputer</span>
        <h1 class="hero-judul">AYOK KITA MERAKIT PC/KOMPUTER DENGAN MUDAH</h1>
        <p class="hero-deskripsi">
          Pelajari pengenalan komponen hardware, tata cara perakitan sistematis, dan uji kemampuan pemahamanmu melalui kuis berwaktu tiga tingkat kesulitan.
        </p>
        <div class="hero-aksi">
          <a href="#/materi" class="btn-primer">
            ${SVG_ICONS.book}
            <span>Mulai Belajar Materi</span>
          </a>
          <a href="#/soal" class="btn-sekunder">
            ${SVG_ICONS.checkCircle}
            <span>Uji Latihan Soal</span>
          </a>
        </div>
      </section>

      <!-- Statistik Status Pemain -->
      <section class="grid-status-beranda">
        <div class="kartu-status">
          <div class="kartu-status-ikon">${SVG_ICONS.trophy}</div>
          <div class="kartu-status-teks">
            <h4>Total Poin (${labelJenjang})</h4>
            <div class="kartu-status-nilai">${totalSkor.toLocaleString("id-ID")} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400;">/ ${totalSkorMaks.toLocaleString("id-ID")}</span></div>
          </div>
        </div>
        <div class="kartu-status">
          <div class="kartu-status-ikon">${SVG_ICONS.cpu}</div>
          <div class="kartu-status-teks">
            <h4>Jenjang & Kelas Aktif</h4>
            <div class="kartu-status-nilai" style="font-size:1.1rem;">${labelJenjang} - Kelas ${kelasAktif}</div>
          </div>
        </div>
        <div class="kartu-status">
          <div class="kartu-status-ikon">${SVG_ICONS.book}</div>
          <div class="kartu-status-teks">
            <h4>Materi Tersedia</h4>
            <div class="kartu-status-nilai">${jmlAlat + jmlBahan + jmlLangkah + jmlTopik} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400;">Topik</span></div>
          </div>
        </div>
      </section>

      <!-- Navigasi Menu Cepat -->
      <h2 class="judul-bagian">Pilihan Modul Pembelajaran</h2>
      <div class="grid-pilihan-menu">
        <a href="#/materi/topik" class="kartu-menu-interaktif">
          <div class="kartu-menu-header">
            <div class="kartu-menu-ikon">${SVG_ICONS.layers}</div>
            <span style="font-size:0.8rem;color:var(--cyan-neon);font-weight:700;">${jmlTopik} Materi</span>
          </div>
          <h3 class="kartu-menu-judul">Materi Pokok Kelas ${kelasAktif}</h3>
          <p class="kartu-menu-deskripsi">Pelajari konsep perangkat keras komputer sesuai jenjang dan kelasmu, lengkap dengan gambar pendukung.</p>
        </a>

        <a href="#/materi/alat" class="kartu-menu-interaktif">
          <div class="kartu-menu-header">
            <div class="kartu-menu-ikon">${SVG_ICONS.wrench}</div>
            <span style="font-size:0.8rem;color:var(--cyan-neon);font-weight:700;">${jmlAlat} Alat</span>
          </div>
          <h3 class="kartu-menu-judul">Alat-Alat yang Digunakan</h3>
          <p class="kartu-menu-deskripsi">Kenali fungsi obeng presisi magnetik, gelang antistatis ESD, dan perkakas teknis perakitan PC.</p>
        </a>

        <a href="#/materi/bahan" class="kartu-menu-interaktif">
          <div class="kartu-menu-header">
            <div class="kartu-menu-ikon">${SVG_ICONS.motherboard}</div>
            <span style="font-size:0.8rem;color:var(--cyan-neon);font-weight:700;">${jmlBahan} Bahan</span>
          </div>
          <h3 class="kartu-menu-judul">Bahan & Komponen PC</h3>
          <p class="kartu-menu-deskripsi">Pahami fungsi CPU, Motherboard, RAM, SSD NVMe, GPU diskrit, dan unit catu daya PSU.</p>
        </a>

        <a href="#/materi/langkah" class="kartu-menu-interaktif">
          <div class="kartu-menu-header">
            <div class="kartu-menu-ikon">${SVG_ICONS.listOrder}</div>
            <span style="font-size:0.8rem;color:var(--cyan-neon);font-weight:700;">${jmlLangkah} Langkah</span>
          </div>
          <h3 class="kartu-menu-judul">Langkah & Tata Cara Merakit</h3>
          <p class="kartu-menu-deskripsi">Panduan langkah perakitan terurut dengan nomor, instruksi detail, dan poin perhatian keamanan sirkuit.</p>
        </a>

        <a href="#/materi/video" class="kartu-menu-interaktif kartu-menu-video">
          <div class="kartu-menu-header">
            <div class="kartu-menu-ikon">${SVG_ICONS.video}</div>
            <span style="font-size:0.8rem;color:var(--cyan-neon);font-weight:700;">${jmlVideo} Video Kelas ${kelasAktif}</span>
          </div>
          <h3 class="kartu-menu-judul">Video Pembelajaran</h3>
          <p class="kartu-menu-deskripsi">Tonton video panduan merakit PC, pengenalan hardware, dan uji nyala BIOS sesuai jenjang dan kelasmu.</p>
        </a>
      </div>
    `;
  }

  // Label jenjang dari konfigurasi (SMP, SMA/MA, SMK)
  function labelJenjangDari(kodeJenjang) {
    const p = window.CONFIG && window.CONFIG.JENJANG_PILIHAN && window.CONFIG.JENJANG_PILIHAN[kodeJenjang];
    return p ? p.label : "SMP";
  }

  // Daftar foto materi/soal dari server Laravel (public/assets/images/materi/)
  let daftarFoto = (window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.daftarFoto) || null;
  const FOLDER_FOTO = ((window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.assetBase) || "/") + "assets/images/materi/";
  function muatDaftarFoto() {
    if (daftarFoto && typeof daftarFoto === "object" && Object.keys(daftarFoto).length > 0) {
      return Promise.resolve(daftarFoto);
    }
    const apiBase = ((window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.apiBase) || "/api").replace(/\/$/, "");
    return fetch(`${apiBase}/foto-materi`, { headers: { Accept: "application/json" }, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : fetch(FOLDER_FOTO + "daftar-foto.json", { cache: "no-store" }).then((r2) => (r2.ok ? r2.json() : {}))))
      .then((d) => { daftarFoto = (d && typeof d === "object" && !Array.isArray(d)) ? d : {}; })
      .catch(() => { daftarFoto = {}; });
  }
  // Mengembalikan alamat foto bila ada, atau null bila fotonya belum disediakan.
  function fotoUrl(dasar) {
    if (!dasar || !daftarFoto || !daftarFoto[dasar]) return null;
    return FOLDER_FOTO + daftarFoto[dasar];
  }
  window.fotoUrl = fotoUrl;
  // Soal berfoto hanya dipakai bila fotonya sudah ada.
  function soalSiapDipakai(item) {
    // Soal yang punya gambar lama (item.foto) tetap dipakai walau foto barunya belum ada.
    return !item.fotoDasar || !!fotoUrl(item.fotoDasar) || !!item.foto;
  }
  // Foto untuk materi/soal: foto baru dari folder materi bila ada, jika tidak pakai gambar lama (SVG).
  function fotoMateri(item) {
    return (item.fotoDasar && fotoUrl(item.fotoDasar)) || item.foto || null;
  }

  // Helper saring data berdasarkan kelas aktif
  // Aturan Bagian C: kelas kosong ([]) tampil untuk semua kelas pada jenjang itu.
  function filterBerdasarkanKelas(daftar, kelasPemain) {
    if (!daftar || !Array.isArray(daftar)) return [];
    return daftar.filter(item => {
      if (!item.kelas || item.kelas.length === 0) return true;
      return item.kelas.includes(kelasPemain);
    });
  }

  // =========================================================================
  // 8. RENDER HALAMAN MATERI (HUB, ALAT, BAHAN, LANGKAH)
  // =========================================================================
  function renderMateriMenu(kontainer) {
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjang);

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <div>
          <h1 style="font-size:1.4rem;font-weight:800;color:var(--text-main);">Materi Pembelajaran</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">Jenjang ${labelJenjang} · Kelas ${kelas}</p>
        </div>
      </div>

      <div class="grid-materi-utama">
        <a href="#/materi/topik" class="kartu-kategori-materi">
          <div class="ikon-kategori-materi">${SVG_ICONS.layers}</div>
          <h3>Materi Pokok Kelas ${kelas}</h3>
          <p>Konsep inti perangkat keras dan perakitan PC untuk kelasmu, lengkap dengan gambar.</p>
        </a>

        <a href="#/materi/alat" class="kartu-kategori-materi">
          <div class="ikon-kategori-materi">${SVG_ICONS.wrench}</div>
          <h3>Alat-Alat yang Digunakan</h3>
          <p>Pelajari fungsi obeng, gelang antistatis, dan perkakas keselamatan kerja teknisi.</p>
        </a>

        <a href="#/materi/bahan" class="kartu-kategori-materi">
          <div class="ikon-kategori-materi">${SVG_ICONS.motherboard}</div>
          <h3>Bahan yang Digunakan</h3>
          <p>Kenali spesifikasi prosesor, motherboard, memori RAM, SSD, dan sistem catu daya.</p>
        </a>

        <a href="#/materi/langkah" class="kartu-kategori-materi">
          <div class="ikon-kategori-materi">${SVG_ICONS.listOrder}</div>
          <h3>Tata Cara / Langkah</h3>
          <p>Instruksi perakitan tahap demi tahap secara runtut dan peringatan risiko kerusakan.</p>
        </a>

        <a href="#/materi/video" class="kartu-kategori-materi kartu-kategori-video">
          <div class="ikon-kategori-materi">${SVG_ICONS.video}</div>
          <h3>Video Pembelajaran</h3>
          <p>Tonton video YouTube terkurasi sesuai jenjang & kelasmu, atau putar video materi lokal.</p>
        </a>
      </div>
    `;
  }

  // Halaman Video Pembelajaran (Bagian Materi -> Video)
  function renderMateriVideo(kontainer) {
    bersihkanVideoPerangkat();
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjang);
    const katalog = filterBerdasarkanKelas((window.MATERI_VIDEO && window.MATERI_VIDEO[jenjang]) || [], kelas);
    const videoServer = Array.isArray(window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.daftarVideo)
      ? window.LARAVEL_CONFIG.daftarVideo
      : [];

    const cariVideoLokal = (id) => videoServer.find((v) => v.id === id);
    const idTerpakai = new Set();

    const kartuKatalog = katalog.map((item) => {
      const lokal = cariVideoLokal(item.id);
      if (lokal) idTerpakai.add(lokal.id);
      const ytId = item.youtubeId || "";
      const urlYoutube = ytId
        ? `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`
        : `https://www.youtube.com/results?search_query=${encodeURIComponent(item.judul)}`;
      const thumbUrl = ytId ? `https://i.ytimg.com/vi/${encodeURIComponent(ytId)}/hqdefault.jpg` : "";

      return `
        <article class="kartu-video-materi warna-${item.warna || "biru"}">
          ${lokal ? `
            <div class="video-player-wadah">
              <video class="video-player-lokal" controls playsinline preload="metadata" src="${escapeHtml(lokal.url)}"></video>
            </div>
          ` : `
            <div class="video-player-wadah" data-yt-wadah="${escapeHtml(ytId)}">
              <button type="button" class="video-thumb-btn" data-putar-yt="${escapeHtml(ytId)}" data-judul-yt="${escapeHtml(item.judul)}" aria-label="Putar video ${escapeHtml(item.judul)}">
                ${thumbUrl ? `<img class="video-thumb-img" src="${thumbUrl}" alt="${escapeHtml(item.judul)}" loading="lazy" onerror="tanganiGambarRusak(this, this.alt, 'Video YouTube')" />` : ""}
                <span class="video-thumb-scrim" aria-hidden="true"></span>
                <span class="video-banner-play">${SVG_ICONS.play}</span>
                <span class="video-badge-tingkat">${escapeHtml(item.tingkat || labelJenjang)}</span>
                ${item.channel ? `<span class="video-badge-channel">${escapeHtml(item.channel)}</span>` : ""}
              </button>
            </div>
          `}
          <div class="video-kartu-isi">
            <h3 class="video-kartu-judul">${escapeHtml(item.judul)}</h3>
            <p class="video-kartu-deskripsi">${escapeHtml(item.deskripsi)}</p>
            ${item.poin && item.poin.length ? `
              <ul class="video-poin-daftar">
                ${item.poin.map((p) => `<li>${ikonInline("check", "ik-hijau")}<span>${escapeHtml(p)}</span></li>`).join("")}
              </ul>
            ` : ""}
            <div class="video-kartu-aksi">
              ${lokal ? `<span class="video-chip-siap">${ikonInline("checkCircle", "ik-hijau")} Video lokal siap diputar di atas</span>` : `
                ${ytId ? `
                  <button type="button" class="btn-primer video-btn-tonton" data-putar-yt="${escapeHtml(ytId)}" data-judul-yt="${escapeHtml(item.judul)}">
                    ${ikonInline("play")}
                    <span>Putar di Sini</span>
                  </button>
                ` : ""}
                <a href="${urlYoutube}" target="_blank" rel="noopener noreferrer" class="btn-sekunder video-btn-eksternal">
                  ${ikonInline("externalLink")}
                  <span>YouTube</span>
                </a>
              `}
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Video tambahan apa pun yang ditaruh di public/assets/videos/ oleh guru/pengembang
    const videoTambahan = videoServer
      .filter((v) => !idTerpakai.has(v.id))
      .map((v) => `
        <article class="kartu-video-materi warna-hijau">
          <div class="video-player-wadah">
            <video class="video-player-lokal" controls playsinline preload="metadata" src="${escapeHtml(v.url)}"></video>
          </div>
          <div class="video-kartu-isi">
            <h3 class="video-kartu-judul">${escapeHtml(v.judul)}</h3>
            <p class="video-kartu-deskripsi">Video materi lokal dari server Laravel (<code>${escapeHtml(v.file)}</code>).</p>
          </div>
        </article>
      `).join("");

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <a href="#/materi" class="btn-kembali">← Kembali ke Materi</a>
        <h2 style="font-size:1.1rem;font-weight:700;">Video Pembelajaran</h2>
      </div>

      <section class="video-hero-box">
        <div class="video-hero-teks">
          <h3>${ikonInline("video")} Video Tutorial Merakit PC (${labelJenjang} · Kelas ${kelas})</h3>
          <p>Semua video YouTube di bawah sudah disesuaikan dengan materi ${labelJenjang} kelas ${kelas}. Klik kartu untuk memutar langsung di halaman ini, atau putar file video lokal dari perangkat.</p>
        </div>
        <label class="btn-sekunder video-btn-pilih-file" for="input-video-lokal-perangkat">
          ${ikonInline("folder", "ik-ungu")}
          <span>Putar Video dari Perangkat (.mp4)</span>
          <input type="file" id="input-video-lokal-perangkat" accept="video/mp4,video/webm,video/ogg" hidden />
        </label>
      </section>

      <div id="wadah-video-perangkat" class="video-perangkat-preview" hidden>
        <div class="video-perangkat-header">
          <strong id="judul-video-perangkat">Video Dipilih</strong>
          <button type="button" id="btn-tutup-video-perangkat" class="btn-sekunder" style="padding:4px 12px;min-height:32px;font-size:0.78rem;">Tutup</button>
        </div>
        <div class="video-player-wadah">
          <video id="player-video-perangkat" class="video-player-lokal" controls playsinline></video>
        </div>
      </div>

      <div class="grid-video-materi">
        ${videoTambahan}
        ${kartuKatalog}
      </div>
    `;

    // Pasang embed YouTube langsung saat pengguna klik thumbnail atau tombol "Putar di Sini"
    kontainer.querySelectorAll("[data-putar-yt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ytId = btn.getAttribute("data-putar-yt");
        const judulYt = btn.getAttribute("data-judul-yt") || "Video Pembelajaran";
        if (!ytId) return;
        const kartu = btn.closest(".kartu-video-materi");
        const wadah = kartu ? kartu.querySelector("[data-yt-wadah]") : null;
        if (!wadah) return;
        AudioManager.jedaUntukEksternal("video");
        wadah.innerHTML = `<iframe class="video-iframe-youtube" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0" title="${escapeHtml(judulYt)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      });
    });

    // Jeda backsound utama saat video lokal diputar, lanjutkan saat dijeda/selesai
    const ikatAudioVideo = (videoEl) => {
      if (!videoEl) return;
      videoEl.addEventListener("play", () => AudioManager.jedaUntukEksternal("video"));
      videoEl.addEventListener("pause", () => AudioManager.lanjutDariEksternal("video"));
      videoEl.addEventListener("ended", () => AudioManager.lanjutDariEksternal("video"));
    };
    kontainer.querySelectorAll("video").forEach(ikatAudioVideo);

    const inputFile = document.getElementById("input-video-lokal-perangkat");
    const wadahPreview = document.getElementById("wadah-video-perangkat");
    const playerPreview = document.getElementById("player-video-perangkat");
    const judulPreview = document.getElementById("judul-video-perangkat");
    const btnTutupPreview = document.getElementById("btn-tutup-video-perangkat");

    if (inputFile && playerPreview && wadahPreview) {
      inputFile.addEventListener("change", () => {
        const file = inputFile.files && inputFile.files[0];
        if (!file) return;
        bersihkanVideoPerangkat();
        videoObjectUrlAktif = URL.createObjectURL(file);
        playerPreview.src = videoObjectUrlAktif;
        if (judulPreview) judulPreview.textContent = file.name;
        wadahPreview.hidden = false;
        playerPreview.play().catch(() => {});
      });
    }

    if (btnTutupPreview && playerPreview && wadahPreview) {
      btnTutupPreview.addEventListener("click", () => {
        playerPreview.pause();
        playerPreview.removeAttribute("src");
        playerPreview.load();
        bersihkanVideoPerangkat();
        wadahPreview.hidden = true;
        AudioManager.lanjutDariEksternal("video");
      });
    }
  }

  // Carousel Slide untuk Alat & Bahan (Bagian 3 & 4)
  // Menyediakan tombol sebelumnya/berikutnya, indikator titik, slide X dari Y, swipe di HP, dan kembali ke Materi.
  let slideIndexAktif = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  function renderMateriSlide(kontainer, tipe) {
    slideIndexAktif = 0;
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const materiJenjang = (window.MATERI && window.MATERI[jenjang]) || {};
    const daftarAsli = materiJenjang[tipe] || [];
    const daftar = filterBerdasarkanKelas(daftarAsli, kelas);

    const judulHalaman = tipe === "alat" ? "Alat-Alat yang Digunakan"
      : tipe === "topik" ? `Materi Pokok Kelas ${kelas}`
      : "Bahan yang Digunakan";

    if (daftar.length === 0) {
      kontainer.innerHTML = `
        <div class="header-subhalaman">
          <a href="#/materi" class="btn-kembali">← Kembali ke Materi</a>
          <h2 style="font-size:1.1rem;font-weight:700;">${judulHalaman}</h2>
        </div>
        <div class="kartu-status" style="justify-content:center;padding:40px 20px;text-align:center;">
          <p style="color:var(--text-muted);">Konten belum tersedia untuk jenjang dan kelas ini.</p>
        </div>
      `;
      return;
    }

    function perbaruiTampilanSlide() {
      const item = daftar[slideIndexAktif];
      const wadahSlide = document.getElementById("wadah-konten-slide");
      const penandaEl = document.getElementById("slide-penanda-teks");
      const dotsEl = document.getElementById("slide-titik-wadah");
      const btnPrev = document.getElementById("btn-slide-prev");
      const btnNext = document.getElementById("btn-slide-next");

      if (!wadahSlide) return;

      // Render informasi slide
      wadahSlide.innerHTML = `
        ${(() => {
          // Materi Pokok: foto dicari lewat daftar foto; bila belum ada, tampil gambar pengganti.
          // Materi Pokok tanpa foto sama sekali: kotak gambar disembunyikan.
          if (item.fotoDasar === undefined && item.foto === null) return "";
          const sumber = fotoMateri(item) || "";
          return `<div class="slide-media-box">
            <img src="${sumber || "data:,"}" alt="${escapeHtml(item.nama)}" onerror="tanganiGambarRusak(this, this.alt, 'Foto menyusul')" ${sumber ? `onclick="window.bukaLightbox(this.src, this.alt)"` : ""} />
          </div>`;
        })()}
        <div class="slide-info-box">
          ${item.kelas && item.kelas.length > 0 ? `<span class="slide-tag-kelas">Khusus Kelas ${item.kelas.join(", ")}</span>` : `<span class="slide-tag-kelas" style="color:var(--text-dim);">Semua Kelas</span>`}
          <h3 class="slide-judul">${escapeHtml(item.nama)}</h3>
          <p class="slide-deskripsi">${escapeHtml(item.deskripsi)}</p>
        </div>
      `;

      if (penandaEl) {
        penandaEl.textContent = `Slide ${slideIndexAktif + 1} dari ${daftar.length}`;
      }

      if (dotsEl) {
        dotsEl.innerHTML = daftar.map((_, i) => `<span class="titik-dot ${i === slideIndexAktif ? 'aktif' : ''}"></span>`).join("");
      }

      if (btnPrev) btnPrev.disabled = slideIndexAktif === 0;
      if (btnNext) btnNext.disabled = slideIndexAktif === daftar.length - 1;
    }

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <a href="#/materi" class="btn-kembali">← Kembali ke Materi</a>
        <h2 style="font-size:1.1rem;font-weight:700;">${judulHalaman}</h2>
      </div>

      <div class="carousel-slide-wadah" id="carousel-sentuh-area">
        <div id="wadah-konten-slide"></div>
        <div class="carousel-navigasi">
          <button class="carousel-tombol-nav" id="btn-slide-prev">Sebelumnya</button>
          <div class="carousel-indikator">
            <span class="teks-slide-penanda" id="slide-penanda-teks"></span>
            <div class="titik-indikator-wadah" id="slide-titik-wadah"></div>
          </div>
          <button class="carousel-tombol-nav" id="btn-slide-next">Berikutnya</button>
        </div>
      </div>
    `;

    perbaruiTampilanSlide();

    // Event handler tombol slide
    const btnPrev = document.getElementById("btn-slide-prev");
    const btnNext = document.getElementById("btn-slide-next");

    btnPrev.addEventListener("click", () => {
      if (slideIndexAktif > 0) {
        slideIndexAktif--;
        perbaruiTampilanSlide();
      }
    });

    btnNext.addEventListener("click", () => {
      if (slideIndexAktif < daftar.length - 1) {
        slideIndexAktif++;
        perbaruiTampilanSlide();
      }
    });

    // Dukungan Gestur Geser (Swipe di Layar HP)
    const areaSentuh = document.getElementById("carousel-sentuh-area");
    if (areaSentuh) {
      areaSentuh.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      areaSentuh.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const selisih = touchEndX - touchStartX;
        if (selisih > 50) {
          // Geser ke kanan (prev)
          if (slideIndexAktif > 0) {
            slideIndexAktif--;
            perbaruiTampilanSlide();
          }
        } else if (selisih < -50) {
          // Geser ke kiri (next)
          if (slideIndexAktif < daftar.length - 1) {
            slideIndexAktif++;
            perbaruiTampilanSlide();
          }
        }
      }, { passive: true });
    }
  }

  // Halaman Langkah-Langkah (Bagian 5)
  function renderMateriLangkah(kontainer) {
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const materiJenjang = (window.MATERI && window.MATERI[jenjang]) || {};
    const daftar = filterBerdasarkanKelas(materiJenjang.langkah || [], kelas);

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <a href="#/materi" class="btn-kembali">← Kembali ke Materi</a>
        <h2 style="font-size:1.1rem;font-weight:700;">Tata Cara / Langkah-Langkah</h2>
      </div>

      <div class="daftar-langkah-wadah">
        ${daftar.map((item, idx) => `
          <div class="kartu-langkah-item">
            <div class="langkah-header">
              <span class="nomor-langkah-badge">${idx + 1}</span>
              <h3 class="langkah-judul">${escapeHtml(item.judul)}</h3>
            </div>
            ${fotoMateri(item) ? `
              <div class="langkah-media">
                <img src="${escapeHtml(fotoMateri(item))}" alt="${escapeHtml(item.judul)}" onerror="tanganiGambarRusak(this, this.alt)" onclick="window.bukaLightbox(this.src, this.alt)" />
              </div>
            ` : ""}
            <p class="langkah-isi">${escapeHtml(item.isi)}</p>
            ${item.perhatian ? `
              <div class="kotak-perhatian">
                ${SVG_ICONS.alertTriangle}
                <div><strong>Perhatian:</strong> ${escapeHtml(item.perhatian)}</div>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================================================
  // 9. HALAMAN MENU SOAL LATIHAN (EASY, NORMAL, HARD)
  // =========================================================================
  function renderSoalMenu(kontainer) {
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjang);
    const skorJenjang = dataPemain.skor[jenjang] || {};

    const levelData = [
      { id: "easy", ikon: ikonInline("seedling", "ik-hijau"), nama: "EASY", kelas: "level-easy", waktu: "Tanpa batas waktu", desc: "Mengenali nama dan fungsi dasar komponen PC" },
      { id: "normal", ikon: ikonInline("bolt", "ik-emas"), nama: "NORMAL", kelas: "level-normal", waktu: "PG 60s · Esai 180s", desc: "Memahami fungsi, perbedaan, dan kecocokan antarkomponen" },
      { id: "hard", ikon: ikonInline("flame", "ik-merah"), nama: "HARD", kelas: "level-hard", waktu: "PG 45s · Esai 120s", desc: "Analisis teknis, urutan langkah, dan troubleshooting" }
    ];

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <div>
          <h1 style="font-size:1.4rem;font-weight:800;color:var(--text-main);">Soal Latihan Merakit PC</h1>
          <p style="font-size:0.85rem;color:var(--text-muted);">Pilih tingkat kesulitan untuk jenjang ${labelJenjang} · Kelas ${kelas}</p>
        </div>
      </div>

      <div class="grid-level-soal">
        ${levelData.map(lvl => {
          const maksNyata = hitungSkorMaksLevel(jenjang, kelas, lvl.id) || 15000;
          const skorInfo = skorJenjang[lvl.id] || { tertinggi: 0, maks: maksNyata, percobaan: 0 };
          return `
            <div class="kartu-level-kuis ${lvl.kelas}">
              <span class="level-tag">${lvl.nama}</span>
              <h2 class="level-nama">${lvl.ikon} ${lvl.nama}</h2>
              <p class="level-deskripsi">${lvl.desc}</p>
              <div class="level-info-waktu">
                ${SVG_ICONS.clock}
                <span>${lvl.waktu}</span>
              </div>
              <div class="level-skor-box">
                <span class="level-skor-label">Skor Tertinggi:</span>
                <span class="level-skor-angka">${skorInfo.tertinggi ? skorInfo.tertinggi.toLocaleString("id-ID") : "0"} / ${maksNyata.toLocaleString("id-ID")}</span>
              </div>
              <div style="font-size:0.75rem;color:var(--text-dim);">Percobaan: ${skorInfo.percobaan || 0} kali</div>
              <a href="#/soal/${lvl.id}/info" class="btn-primer" style="justify-content:center;margin-top:6px;text-decoration:none;">
                <span>Pilih Level ${lvl.nama}</span>
              </a>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // =========================================================================
  // 10. ENGINE KUIS (TIMER PRESISI DATE.NOW, ESAY MATCHING, LIGHTBOX, HASIL)
  // =========================================================================
  const KuisEngine = {
    levelAktif: "easy",
    jenjangAktif: "smp",
    daftarSoal: [],
    indeksSoal: 0,
    soalAktif: null,
    skorBerjalan: 0,
    rekapHasil: [], // [ { id, teks, foto, tipe: "pg"|"esai", jawabanPemain, jawabanBenarTeks, status: "benar"|"salah"|"waktu_habis", poinDapat, penjelasan, kunciIdeal } ]
    timerWaktuAkhir: 0,
    timerIntervalId: null,
    waktuTersisaDetik: 0,
    apakahTerkunci: false,

    // 10.1 Inisialisasi Bank Soal & Shuffle (Fisher-Yates)
    siapkanKuis(level) {
      this.levelAktif = level;
      this.jenjangAktif = dataPemain.profil.jenjang;
      const kelasAktif = dataPemain.profil.kelas;

      const bankJenjang = (window.SOAL && window.SOAL[this.jenjangAktif]) || {};
      const bankLevel = bankJenjang[level] || { pg: [], esai: [] };

      // Saring berdasarkan kelas aktif
      const poolPG = filterBerdasarkanKelas(bankLevel.pg, kelasAktif).filter(soalSiapDipakai);
      const poolEsai = filterBerdasarkanKelas(bankLevel.esai, kelasAktif).filter(soalSiapDipakai);

      const targetPG = (window.CONFIG && window.CONFIG.ATURAN_SKOR.targetJumlahPG) || 25;
      const targetEsai = (window.CONFIG && window.CONFIG.ATURAN_SKOR.targetJumlahEsai) || 5;

      // Acak urutan bank soal (Fisher-Yates)
      const pgAcak = this.shuffle([...poolPG]);
      const esaiAcak = this.shuffle([...poolEsai]);

      // Ambil sesuai target atau semua yang tersedia jika kurang
      const pgTerpilih = pgAcak.slice(0, targetPG).map(item => {
        // Acak urutan pilihan A, B, C, D
        const opsiBersamaIndex = item.pilihan.map((teks, idx) => ({ teks, idxAsli: idx }));
        const opsiAcak = this.shuffle(opsiBersamaIndex);
        const indexJawabanBaru = opsiAcak.findIndex(o => o.idxAsli === item.jawaban);

        return {
          id: item.id,
          tipe: "pg",
          teks: item.teks,
          foto: fotoMateri(item),
          pilihan: opsiAcak.map(o => o.teks),
          jawabanIndex: indexJawabanBaru,
          jawabanBenarTeks: item.pilihan[item.jawaban],
          penjelasan: item.penjelasan
        };
      });

      const esaiTerpilih = esaiAcak.slice(0, targetEsai).map(item => {
        return {
          id: item.id,
          tipe: "esai",
          teks: item.teks,
          foto: fotoMateri(item),
          kunciIdeal: item.kunciIdeal,
          kataKunci: item.kataKunci
        };
      });

      // Pilihan ganda dikerjakan dulu, lalu esai (Bagian 6)
      this.daftarSoal = [...pgTerpilih, ...esaiTerpilih];
      this.indeksSoal = 0;
      this.skorBerjalan = 0;
      this.rekapHasil = [];
      this.apakahTerkunci = false;

      // Hitung skor maksimal dinamis
      const poinPG = (window.CONFIG && window.CONFIG.ATURAN_SKOR.poinPerPG) || 1000;
      const poinEsai = (window.CONFIG && window.CONFIG.ATURAN_SKOR.poinPerEsai) || 2000;
      this.skorMaksimal = (pgTerpilih.length * poinPG) + (esaiTerpilih.length * poinEsai);

      return {
        totalPG: pgTerpilih.length,
        totalEsai: esaiTerpilih.length,
        totalSoal: this.daftarSoal.length,
        skorMaksimal: this.skorMaksimal,
        isKurangDariTarget: (pgTerpilih.length < targetPG || esaiTerpilih.length < targetEsai)
      };
    },

    shuffle(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    },

    // 10.2 Manajemen Timer Berbasis Date.now() (Bagian 6: Akurat walau layar terkunci/tab berpindah)
    mulaiTimer(detik, onHabisCallback) {
      this.hentikanTimer();
      if (!detik || detik <= 0) return;

      this.timerWaktuAkhir = Date.now() + (detik * 1000);
      const elTimer = document.getElementById("kuis-timer-nilai");
      const elBox = document.getElementById("kuis-timer-box");

      const update = () => {
        const sisaMs = this.timerWaktuAkhir - Date.now();
        const sisaDetik = Math.max(0, Math.ceil(sisaMs / 1000));
        this.waktuTersisaDetik = sisaDetik;

        if (elTimer) {
          const menit = Math.floor(sisaDetik / 60);
          const sisaDetikMod = sisaDetik % 60;
          elTimer.textContent = `${menit}:${sisaDetikMod < 10 ? '0' : ''}${sisaDetikMod}`;
        }

        if (elBox) {
          if (sisaDetik <= 10) {
            elBox.classList.add("timer-kritis");
          } else {
            elBox.classList.remove("timer-kritis");
          }
        }

        if (sisaMs <= 0) {
          this.hentikanTimer();
          if (onHabisCallback) onHabisCallback();
        }
      };

      update();
      this.timerIntervalId = setInterval(update, 250);
    },

    hentikanTimer() {
      if (this.timerIntervalId) {
        clearInterval(this.timerIntervalId);
        this.timerIntervalId = null;
      }
    },

    // 10.3 Penilaian Jawaban Pilihan Ganda
    prosesJawabanPG(indexDipilih, apakahWaktuHabis = false) {
      if (this.apakahTerkunci) return;
      this.apakahTerkunci = true;
      this.hentikanTimer();

      const soal = this.daftarSoal[this.indeksSoal];
      const poinPerPG = (window.CONFIG && window.CONFIG.ATURAN_SKOR.poinPerPG) || 1000;
      const cfgLevel = (window.CONFIG && window.CONFIG.KUIS[this.levelAktif]) || {};

      let status = "salah";
      let poinDapat = 0;
      let teksDipilih = "Tidak dijawab";

      if (apakahWaktuHabis) {
        status = "waktu_habis";
      } else if (indexDipilih !== null && indexDipilih !== undefined) {
        teksDipilih = soal.pilihan[indexDipilih];
        if (indexDipilih === soal.jawabanIndex) {
          status = "benar";
          poinDapat = poinPerPG;
          this.skorBerjalan += poinDapat;
        }
      }

      this.rekapHasil.push({
        id: soal.id,
        tipe: "pg",
        teks: soal.teks,
        foto: soal.foto,
        jawabanPemain: teksDipilih,
        jawabanBenarTeks: soal.jawabanBenarTeks,
        status: status,
        poinDapat: poinDapat,
        penjelasan: soal.penjelasan
      });

      // Kunci semua tombol opsi pilihan ganda
      const semuaBtn = document.querySelectorAll(".btn-opsi-jawaban");
      semuaBtn.forEach(btn => {
        btn.disabled = true;
        const idxBtn = parseInt(btn.getAttribute("data-index"), 10);
        if (idxBtn === indexDipilih) {
          // Sorot pilihan pemain
          btn.classList.add("terpilih-pemain");
        }
      });

      // Umpan balik langsung khusus Level EASY (Bagian 6)
      if (cfgLevel.umpanBalikLangsung && !apakahWaktuHabis) {
        // Tunjukkan warna benar/salah
        semuaBtn.forEach(btn => {
          const idxBtn = parseInt(btn.getAttribute("data-index"), 10);
          if (idxBtn === soal.jawabanIndex) {
            btn.classList.add("jawaban-benar");
            if (idxBtn === indexDipilih && status === "benar") tampilkanKonfeti(22);
          } else if (idxBtn === indexDipilih && status === "salah") {
            btn.classList.add("jawaban-salah");
          }
        });

        const kotakUmpan = document.getElementById("kuis-umpan-balik-wadah");
        if (kotakUmpan) {
          kotakUmpan.style.display = "flex";
          kotakUmpan.innerHTML = `
            <div class="umpan-balik-status ${status}">
              ${status === "benar" ? `${ikonInline("checkCircle", "ik-hijau")} Jawaban Benar! (+${poinPerPG.toLocaleString("id-ID")} Poin)` : `${ikonInline("xMark", "ik-merah")} Belum tepat (0 Poin)`}
            </div>
            <p class="umpan-balik-penjelasan">${escapeHtml(soal.penjelasan)}</p>
            <button class="btn-lanjut-kuis" id="btn-lanjut-umpan-balik">Lanjut ke Soal Berikutnya →</button>
          `;
          document.getElementById("btn-lanjut-umpan-balik").addEventListener("click", () => {
            this.lanjutKeSoalBerikutnya();
          });
        }
      } else {
        // Pada NORMAL dan HARD: jeda sekitar 400 ms yang hanya menyorot pilihan pemain (tanpa menunjukkan benar/salah) sebelum lanjut (Bagian 6)
        setTimeout(() => {
          this.lanjutKeSoalBerikutnya();
        }, 400);
      }
    },

    // 10.4 Penilaian Jawaban Esai Berbasis Keyword Matching (Bagian 6)
    prosesJawabanEsai(jawabanTeks, apakahWaktuHabis = false) {
      if (this.apakahTerkunci) return;
      this.apakahTerkunci = true;
      this.hentikanTimer();
      const soal = this.daftarSoal[this.indeksSoal];
      if (!soal) return;
      const poinPerEsai = (window.CONFIG && window.CONFIG.ATURAN_SKOR.poinPerEsai) || 2000;
      const ambang = (window.CONFIG && window.CONFIG.ATURAN_SKOR.ambangKataKunciEsai) || 0.6;

      const teksBersih = (jawabanTeks || "").trim();
      let status = "salah";
      let poinDapat = 0;

      if (apakahWaktuHabis && !teksBersih) {
        status = "waktu_habis";
      } else if (teksBersih) {
        // Sanitasi teks input: lowercase, hilangkan tanda baca, gabungkan spasi berlebih
        const teksNormal = teksBersih.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ");

        // Hitung kecocokan tiap kelompok sinonim kata kunci
        const kelompokKata = soal.kataKunci || [];
        let kelompokCocok = 0;

        kelompokKata.forEach(kelompok => {
          const cocok = kelompok.some(sinonim => {
            const sinNormal = sinonim.toLowerCase().trim();
            return sinNormal && teksNormal.includes(sinNormal);
          });
          if (cocok) kelompokCocok++;
        });

        // Benar jika memuat minimal 60% kelompok (ambang dihitung pembulatan ke atas)
        const targetCocok = Math.ceil(kelompokKata.length * ambang);
        if (kelompokKata.length > 0 && kelompokCocok >= targetCocok) {
          status = "benar";
          poinDapat = poinPerEsai;
          this.skorBerjalan += poinDapat;
        }
      }

      this.rekapHasil.push({
        id: soal.id,
        tipe: "esai",
        teks: soal.teks,
        foto: soal.foto || null,
        jawabanPemain: teksBersih || "Tidak dijawab",
        jawabanBenarTeks: soal.kunciIdeal,
        status: status,
        poinDapat: poinDapat,
        penjelasan: `Kunci Ideal: ${soal.kunciIdeal}`,
        kunciIdeal: soal.kunciIdeal
      });

      this.lanjutKeSoalBerikutnya();
    },

    lanjutKeSoalBerikutnya() {
      this.apakahTerkunci = false;
      this.indeksSoal++;
      if (this.indeksSoal < this.daftarSoal.length) {
        renderTampilanSoalAktif();
      } else {
        // Kuis Selesai! Masuk ke halaman hasil
        this.selesaikanKuis();
      }
    },

    selesaikanKuis() {
      // 1. Hitung total poin
      const totalPoinDiraih = this.skorBerjalan;
      const skorMaks = this.skorMaksimal;
      const skorData = dataPemain.skor[this.jenjangAktif][this.levelAktif];

      // 2. Tambah percobaan selesai (Bagian 6: bertambah saat kuis selesai)
      skorData.percobaan = (skorData.percobaan || 0) + 1;
      skorData.maks = skorMaks;

      // 3. Cek Rekor Baru (hanya jika melebihi skor tertinggi lama)
      let adalahRekorBaru = false;
      const skorLama = skorData.tertinggi || 0;
      if (totalPoinDiraih > skorLama) {
        adalahRekorBaru = true;
        skorData.tertinggi = totalPoinDiraih;
      }

      // Hitung jumlah benar dan salah
      let jmlBenar = 0;
      let jmlSalah = 0;
      this.rekapHasil.forEach(r => {
        if (r.status === "benar") jmlBenar++;
        else jmlSalah++;
      });
      skorData.benar = jmlBenar;
      skorData.salah = jmlSalah;

      // Simpan skor lokal
      simpanDataPemain();

      // Sinkronisasi ke LayananData jika Rekor Baru
      if (adalahRekorBaru && window.LayananData) {
        const entriSinkron = {
          playerKey: window.LayananData.ambilPlayerKey ? window.LayananData.ambilPlayerKey() : undefined,
          nama: dataPemain.profil.nama,
          avatar: dataPemain.profil.avatar,
          kelas: dataPemain.profil.kelas,
          skor: totalPoinDiraih
        };

        window.LayananData.kirimSkor(this.jenjangAktif, this.levelAktif, entriSinkron)
          .then(res => {
            tampilkanToast(res.pesan);
          })
          .catch(err => {
            // Jika offline, masukkan ke antrean sinkron
            dataPemain.antrean.push({
              jenjang: this.jenjangAktif,
              level: this.levelAktif,
              skor: totalPoinDiraih,
              waktu: new Date().toISOString(),
              status: "menunggu"
            });
            simpanDataPemain();
            tampilkanToast("Skor disimpan di antrean offline.");
          });
      }

      // Simpan riwayat kuis sementara di memori untuk halaman hasil & tinjau
      this.hasilAkhir = {
        totalPoin: totalPoinDiraih,
        skorMaks: skorMaks,
        skorLama: skorLama,
        adalahRekorBaru: adalahRekorBaru,
        jmlBenar: jmlBenar,
        jmlSalah: jmlSalah,
        totalSoal: this.daftarSoal.length
      };

      navigasiKe(`#/soal/${this.levelAktif}/hasil`);
    }
  };

  // =========================================================================
  // 11. RENDER KUIS (INFO SEBELUM MULAI, MAIN, HASIL, TINJAU)
  // =========================================================================
  function renderKuisInfo(kontainer, level) {
    if (!["easy", "normal", "hard"].includes(level)) {
      navigasiKe("#/soal");
      return;
    }
    const configLevel = (window.CONFIG && window.CONFIG.KUIS[level]) || {};
    const aturanSkor = (window.CONFIG && window.CONFIG.ATURAN_SKOR) || {};
    const poinPG = aturanSkor.poinPerPG || 1000;
    const poinEsai = aturanSkor.poinPerEsai || 2000;
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjang);

    // Siapkan soal untuk menghitung ketersediaan
    const infoSoal = KuisEngine.siapkanKuis(level);

    let infoWaktu = "Tanpa batas waktu per soal.";
    if (level === "normal") infoWaktu = "Pilihan Ganda: 1 menit (60 detik) · Esai: 3 menit (180 detik) per soal.";
    if (level === "hard") infoWaktu = "Pilihan Ganda: 45 detik · Esai: 2 menit (120 detik) per soal.";

    kontainer.innerHTML = `
      <div class="kuis-wadah">
        <div class="kartu-hasil-kuis" style="text-align:left;align-items:stretch;">
          <div class="header-subhalaman" style="margin-bottom:0;">
            <a href="#/soal" class="btn-kembali">← Pilih Level Lain</a>
            <span class="level-tag" style="background:rgba(255,210,63,0.15);color:var(--cyan-neon);">${level.toUpperCase()}</span>
          </div>

          <h1 class="judul-prakuis" style="font-size:1.5rem;font-weight:800;color:var(--text-main);margin-top:12px;">Sebelum Mulai: Level ${level.toUpperCase()}</h1>
          <p style="font-size:0.9rem;color:var(--text-muted);">${configLevel.deskripsi}</p>

          ${infoSoal.totalSoal === 0 ? `
            <div class="kotak-perhatian" style="background:rgba(220,38,38,0.1);border-color:rgba(220,38,38,0.3);color:#991b1b;">
              ${SVG_ICONS.alertTriangle}
              <div>Belum ada soal tersedia untuk jenjang dan kelas ini.</div>
            </div>
          ` : ""}

          <div class="kotak-info-prakuis" style="background:var(--bg-surface-elevated);border-radius:12px;padding:16px;margin:12px 0;display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
            <div><strong>Jenjang:</strong> ${labelJenjang} (Kelas ${kelas})</div>
            <div><strong>Jumlah Soal:</strong> ${infoSoal.totalPG} Pilihan Ganda + ${infoSoal.totalEsai} Esai (Total ${infoSoal.totalSoal} Soal)</div>
            <div><strong>Aturan Waktu:</strong> ${infoWaktu}</div>
            <div><strong>Aturan Poin:</strong> Pilihan Ganda ${poinPG.toLocaleString("id-ID")} poin/soal · Esai ${poinEsai.toLocaleString("id-ID")} poin/soal</div>
            <div><strong>Total Skor Maksimal:</strong> ${infoSoal.skorMaksimal.toLocaleString("id-ID")} Poin</div>
          </div>

          <button id="btn-mulai-mengerjakan" class="btn-primer btn-mulai-kuis" style="width:100%;min-height:52px;font-size:1.05rem;justify-content:center;" ${infoSoal.totalSoal === 0 ? "disabled" : ""}>
            <span>MULAI MENGERJAKAN</span>
          </button>
        </div>
      </div>
    `;

    document.getElementById("btn-mulai-mengerjakan").addEventListener("click", () => {
      if (infoSoal.totalSoal === 0) return;
      navigasiKe(`#/soal/${level}/main`);
    });
  }

  function renderKuisMain(kontainer, level) {
    if (!["easy", "normal", "hard"].includes(level)) {
      navigasiKe("#/soal");
      return;
    }

    // Jika daftar soal kosong atau level berbeda (misal langsung buka url hash), inisialisasi ulang
    if (!KuisEngine.daftarSoal || KuisEngine.daftarSoal.length === 0 || KuisEngine.levelAktif !== level) {
      KuisEngine.siapkanKuis(level);
    }
    if (!KuisEngine.daftarSoal || KuisEngine.daftarSoal.length === 0) {
      tampilkanToast("Soal untuk level ini belum tersedia.");
      navigasiKe("#/soal");
      return;
    }

    // Sembunyikan navbar dan footer selama kuis berlangsung (Bagian 6)
    document.body.classList.add("mode-kuis-aktif");

    kontainer.innerHTML = `
      <div class="kuis-wadah">
        <!-- Topbar Kuis -->
        <div class="kuis-topbar">
          <button class="btn-keluar-kuis" id="btn-keluar-kuis-aktif">✕ Keluar</button>
          <div class="kuis-info-soal" id="kuis-nomor-soal-teks">Soal 1 / 30</div>
          <div class="timer-box" id="kuis-timer-box" style="display:none;">
            ${SVG_ICONS.clock}
            <span id="kuis-timer-nilai">00:00</span>
          </div>
          <div class="skor-berjalan-badge" id="kuis-skor-berjalan-badge" style="display:none;">
            Skor: <span id="kuis-skor-berjalan-angka">0</span>
          </div>
        </div>

        <!-- Bar Progres -->
        <div class="progres-kuis-wadah">
          <div class="progres-kuis-bar" id="kuis-progres-bar" style="width: 0%;"></div>
        </div>

        <!-- Wadah Soal Dinamis -->
        <div id="wadah-soal-dinamis"></div>
      </div>
    `;

    // Tombol Keluar dengan Konfirmasi Wajib (Bagian 6)
    document.getElementById("btn-keluar-kuis-aktif").addEventListener("click", () => {
      window.tampilkanKonfirmasi(
        "Keluar dari Kuis?",
        "Keluar? Progres dan poin level ini akan hilang.",
        () => {
          KuisEngine.hentikanTimer();
          document.body.classList.remove("mode-kuis-aktif");
          navigasiKe("#/soal");
        }
      );
    });

    renderTampilanSoalAktif();
  }

  function renderTampilanSoalAktif() {
    const soal = KuisEngine.daftarSoal[KuisEngine.indeksSoal];
    if (!soal) {
      navigasiKe("#/soal");
      return;
    }
    const totalSoal = KuisEngine.daftarSoal.length;
    const nomorSoal = KuisEngine.indeksSoal + 1;
    const level = KuisEngine.levelAktif;
    const cfgLevel = (window.CONFIG && window.CONFIG.KUIS[level]) || {};

    // 1. Update Nomor & Progres
    const nomorEl = document.getElementById("kuis-nomor-soal-teks");
    const barEl = document.getElementById("kuis-progres-bar");
    if (nomorEl) nomorEl.textContent = `Soal ${nomorSoal} / ${totalSoal}`;
    if (barEl) barEl.style.width = `${((nomorSoal - 1) / totalSoal) * 100}%`;

    // 2. Skor Berjalan (HANYA tampil pada level EASY, disembunyikan di NORMAL/HARD - Bagian 6)
    const skorBadgeEl = document.getElementById("kuis-skor-berjalan-badge");
    const skorAngkaEl = document.getElementById("kuis-skor-berjalan-angka");
    if (skorBadgeEl && skorAngkaEl) {
      if (cfgLevel.tampilkanSkorBerjalan) {
        skorBadgeEl.style.display = "block";
        skorAngkaEl.textContent = KuisEngine.skorBerjalan.toLocaleString("id-ID");
      } else {
        skorBadgeEl.style.display = "none";
      }
    }

    // 3. Timer (Hanya aktif pada NORMAL & HARD)
    const timerBoxEl = document.getElementById("kuis-timer-box");
    const batasWaktu = soal.tipe === "pg" ? cfgLevel.batasWaktuPG : cfgLevel.batasWaktuEsai;

    if (batasWaktu > 0) {
      if (timerBoxEl) timerBoxEl.style.display = "flex";
      KuisEngine.mulaiTimer(batasWaktu, () => {
        // Waktu Habis!
        if (soal.tipe === "pg") {
          KuisEngine.prosesJawabanPG(null, true);
        } else {
          const textarea = document.getElementById("input-esai-jawaban");
          KuisEngine.prosesJawabanEsai(textarea ? textarea.value : "", true);
        }
      });
    } else {
      if (timerBoxEl) timerBoxEl.style.display = "none";
      KuisEngine.hentikanTimer();
    }

    // 4. Render Konten Soal
    const wadah = document.getElementById("wadah-soal-dinamis");
    if (!wadah) return;

    const huruf = ["A", "B", "C", "D"];

    if (soal.tipe === "pg") {
      wadah.innerHTML = `
        <div class="kartu-soal-aktif">
          ${soal.foto ? `
            <div class="foto-soal-wadah">
              <img src="${soal.foto}" alt="Ilustrasi Soal" onerror="tanganiGambarRusak(this, 'Soal Bergambar')" onclick="window.bukaLightbox('${soal.foto}', 'Perbesar Gambar Soal')" />
            </div>
          ` : ""}
          <p class="teks-pertanyaan">${escapeHtml(soal.teks)}</p>

          <div class="daftar-opsi-jawaban">
            ${soal.pilihan.map((opsi, idx) => `
              <button class="btn-opsi-jawaban" data-index="${idx}">
                <span class="huruf-opsi">${huruf[idx]}</span>
                <span>${escapeHtml(opsi)}</span>
              </button>
            `).join("")}
          </div>

          <div id="kuis-umpan-balik-wadah" class="kotak-umpan-balik" style="display:none;"></div>
        </div>
      `;

      // Event click opsi jawaban
      const opsiBtns = wadah.querySelectorAll(".btn-opsi-jawaban");
      opsiBtns.forEach(btn => {
        btn.addEventListener("click", function () {
          const idx = parseInt(this.getAttribute("data-index"), 10);
          KuisEngine.prosesJawabanPG(idx, false);
        });
      });
    } else {
      // Soal Esai
      const poinEsaiLabel = ((window.CONFIG && window.CONFIG.ATURAN_SKOR.poinPerEsai) || 2000).toLocaleString("id-ID");
      wadah.innerHTML = `
        <div class="kartu-soal-aktif">
          ${soal.foto ? `
            <div class="foto-soal-wadah">
              <img src="${escapeHtml(soal.foto)}" alt="Ilustrasi Soal" onerror="tanganiGambarRusak(this, 'Soal Bergambar')" onclick="window.bukaLightbox(this.src, 'Perbesar Gambar Soal')" />
            </div>
          ` : ""}
          <div style="font-size:0.75rem;font-weight:700;color:var(--cyan-neon);letter-spacing:0.05em;text-transform:uppercase;">Soal Esai Singkat (${poinEsaiLabel} Poin)</div>
          <p class="teks-pertanyaan">${escapeHtml(soal.teks)}</p>

          <div class="area-input-esai">
            <textarea id="input-esai-jawaban" class="textarea-esai" placeholder="Ketikkan jawaban singkat Anda di sini..."></textarea>
            <button id="btn-kirim-esai-jawaban" class="btn-kirim-esai">Kirim Jawaban</button>
          </div>
        </div>
      `;

      const textarea = document.getElementById("input-esai-jawaban");
      const btnKirim = document.getElementById("btn-kirim-esai-jawaban");

      // Menjamin kolom jawaban tidak tertutup virtual keyboard di HP (Bagian 6: scrollIntoView)
      if (textarea) {
        textarea.addEventListener("focus", function () {
          setTimeout(() => {
            this.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 300);
        });
      }

      if (btnKirim) {
        btnKirim.addEventListener("click", () => {
          KuisEngine.prosesJawabanEsai(textarea ? textarea.value : "", false);
        });
      }
    }
  }

  // 11.3 Render Halaman Hasil Kuis (Bagian 6)
  function renderKuisHasil(kontainer, level) {
    document.body.classList.remove("mode-kuis-aktif");

    const hasil = KuisEngine.hasilAkhir || {
      totalPoin: 0,
      skorMaks: 35000,
      skorLama: 0,
      adalahRekorBaru: false,
      jmlBenar: 0,
      jmlSalah: 0,
      totalSoal: 30
    };

    const persentase = hasil.skorMaks > 0 ? Math.round((hasil.totalPoin / hasil.skorMaks) * 100) : 0;

    // Predikat evaluatif sesuai config.js (Bagian 6)
    const daftarPredikat = (window.CONFIG && window.CONFIG.PREDIKAT_SKOR) || [];
    let predikatTeks = "Terus Berlatih";
    let predikatKelas = "predikat-latih";

    for (let p of daftarPredikat) {
      if (persentase >= p.min) {
        predikatTeks = p.teks;
        predikatKelas = p.kelasWarna;
        break;
      }
    }

    if (hasil.adalahRekorBaru) setTimeout(() => tampilkanKonfeti(44), 300);

    kontainer.innerHTML = `
      <div class="kuis-wadah">
        <div class="kartu-hasil-kuis">
          ${hasil.adalahRekorBaru ? `
            <div class="badge-rekor-baru">${ikonInline("trophy", "ik-emas")} REKOR BARU!</div>
          ` : `
            <div style="font-size:0.85rem;color:var(--text-muted);">Skor Tertinggi Lama: ${hasil.skorLama.toLocaleString("id-ID")} Poin</div>
          `}

          <div>
            <div class="skor-angka-besar">${hasil.totalPoin.toLocaleString("id-ID")}</div>
            <div class="skor-maks-sub">dari skor maksimal ${hasil.skorMaks.toLocaleString("id-ID")} poin</div>
          </div>

          <div class="predikat-lencana ${predikatKelas}">
            ${predikatTeks} (${persentase}%)
          </div>

          <div class="grid-statistik-hasil">
            <div class="stat-item">
              <span>Jawaban Benar</span>
              <strong style="color:var(--green-neon);">${hasil.jmlBenar}</strong>
            </div>
            <div class="stat-item">
              <span>Jawaban Salah</span>
              <strong style="color:var(--red-neon);">${hasil.jmlSalah}</strong>
            </div>
            <div class="stat-item">
              <span>Total Soal</span>
              <strong>${hasil.totalSoal}</strong>
            </div>
          </div>

          <div class="hasil-grup-tombol">
            <a href="#/soal/${level}/tinjau" class="btn-sekunder">
              <span>Tinjau Jawaban</span>
            </a>
            <a href="#/soal/${level}/info" class="btn-primer">
              <span>Coba Lagi</span>
            </a>
            <a href="#/soal" class="btn-sekunder">
              <span>Menu Soal</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // 11.4 Render Tinjau Jawaban (Bagian 6)
  function renderKuisTinjau(kontainer, level) {
    const rekap = KuisEngine.rekapHasil || [];

    kontainer.innerHTML = `
      <div class="header-subhalaman">
        <a href="#/soal/${level}/hasil" class="btn-kembali">← Kembali ke Hasil</a>
        <h2 style="font-size:1.1rem;font-weight:700;">Tinjau Jawaban (Level ${level.toUpperCase()})</h2>
      </div>

      <div class="daftar-tinjau-wadah">
        ${rekap.length === 0 ? `
          <div class="kartu-status" style="justify-content:center;padding:30px;"><p>Belum ada rekaman jawaban kuis.</p></div>
        ` : rekap.map((item, idx) => {
          let badgeHtml;
          if (item.status === "benar") {
            badgeHtml = `<span class="tinjau-status-badge tinjau-benar">${ikonInline("check", "ik-hijau")} Benar (+${item.poinDapat.toLocaleString("id-ID")})</span>`;
          } else if (item.status === "waktu_habis") {
            badgeHtml = `<span class="tinjau-status-badge tinjau-waktu-habis">${ikonInline("clock", "ik-oranye")} Waktu Habis (0 Poin)</span>`;
          } else {
            badgeHtml = `<span class="tinjau-status-badge tinjau-salah">${ikonInline("xMark", "ik-merah")} Salah (0 Poin)</span>`;
          }

          return `
            <div class="kartu-tinjau-item">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:700;color:var(--cyan-neon);">Soal #${idx + 1} (${item.tipe.toUpperCase()})</span>
                ${badgeHtml}
              </div>

              ${item.foto ? `
                <div class="foto-soal-wadah" style="max-height:160px;">
                  <img src="${escapeHtml(item.foto)}" alt="Foto Soal" onerror="tanganiGambarRusak(this, 'Soal')" onclick="window.bukaLightbox(this.src, 'Perbesar')" />
                </div>
              ` : ""}

              <p style="font-weight:600;color:var(--text-main);">${escapeHtml(item.teks)}</p>

              <div style="background:var(--bg-surface-elevated);padding:12px;border-radius:8px;display:flex;flex-direction:column;gap:6px;font-size:0.85rem;">
                <div><strong style="color:var(--text-muted);">Jawaban Anda:</strong> <span style="color:${item.status === 'benar' ? 'var(--green-neon)' : 'var(--red-neon)'};">${escapeHtml(item.jawabanPemain)}</span></div>
                <div><strong style="color:var(--text-muted);">Jawaban Benar:</strong> <span style="color:var(--cyan-neon);">${escapeHtml(item.jawabanBenarTeks)}</span></div>
              </div>

              ${item.penjelasan ? `
                <div style="font-size:0.82rem;color:var(--text-muted);border-top:1px solid var(--border-subtle);padding-top:8px;">
                  <strong>Pembahasan:</strong> ${escapeHtml(item.penjelasan)}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // =========================================================================
  // 12. HALAMAN PAPAN SKOR (SKOR SAYA & PERINGKAT ONLINE SIMULASI)
  // =========================================================================
  let tabSkorAktif = "saya"; // "saya" | "online"
  let filterPeringkatLevel = "easy";

  function renderPapanSkor(kontainer) {
    const jenjang = dataPemain.profil.jenjang;
    const kelas = dataPemain.profil.kelas;
    const labelJenjang = labelJenjangDari(jenjang);
    const skorObj = dataPemain.skor[jenjang] || {};

    const levels = ["easy", "normal", "hard"];
    let totalSkorTertinggi = 0;
    let totalSkorMaks = 0;

    levels.forEach(lvl => {
      const s = skorObj[lvl] || { tertinggi: 0 };
      const maksNyata = hitungSkorMaksLevel(jenjang, kelas, lvl) || s.maks || 15000;
      totalSkorTertinggi += s.tertinggi || 0;
      totalSkorMaks += maksNyata;
    });

    kontainer.innerHTML = `
      <div class="wadah-tab-skor">
        <button class="btn-tab-skor ${tabSkorAktif === 'saya' ? 'aktif' : ''}" id="tab-btn-skor-saya">Skor Saya</button>
        <button class="btn-tab-skor ${tabSkorAktif === 'online' ? 'aktif' : ''}" id="tab-btn-skor-online">Peringkat Online</button>
      </div>

      <div id="wadah-konten-papan-skor"></div>
    `;

    document.getElementById("tab-btn-skor-saya").addEventListener("click", () => {
      tabSkorAktif = "saya";
      renderPapanSkor(kontainer);
    });

    document.getElementById("tab-btn-skor-online").addEventListener("click", () => {
      tabSkorAktif = "online";
      renderPapanSkor(kontainer);
    });

    const wadahKonten = document.getElementById("wadah-konten-papan-skor");
    if (!wadahKonten) return;

    if (tabSkorAktif === "saya") {
      // TAB 1: SKOR SAYA
      wadahKonten.innerHTML = `
        <div class="profil-ringkasan-skor">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="avatar-nav" style="width:52px;height:52px;">
              ${ambilAvatarSvg(dataPemain.profil.avatar)}
            </div>
            <div>
              <h2 style="font-size:1.15rem;font-weight:700;">${escapeHtml(dataPemain.profil.nama)}</h2>
              <p style="font-size:0.8rem;color:var(--text-muted);">${labelJenjang} · Kelas ${kelas}</p>
            </div>
          </div>
          <div style="text-align:right;">
            <div class="total-skor-label">Total Poin Tertinggi</div>
            <div class="total-skor-angka">${totalSkorTertinggi.toLocaleString("id-ID")} <span style="font-size:0.78rem;font-weight:500;color:var(--text-muted);">/ ${totalSkorMaks.toLocaleString("id-ID")}</span></div>
          </div>
        </div>

        <h3 class="judul-bagian">Rincian Per Level (${labelJenjang})</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${levels.map(lvl => {
            const maksNyata = hitungSkorMaksLevel(jenjang, kelas, lvl) || 15000;
            const s = skorObj[lvl] || { tertinggi: 0, maks: maksNyata, percobaan: 0 };
            const pct = maksNyata > 0 ? Math.min(100, Math.round((s.tertinggi / maksNyata) * 100)) : 0;
            const sudahDikerjakan = (s.percobaan || 0) > 0 || s.tertinggi > 0;

            return `
              <div class="kartu-status" style="justify-content:space-between;flex-wrap:wrap;">
                <div>
                  <span class="level-tag" style="background:rgba(255,210,63,0.12);color:var(--cyan-neon);margin-bottom:4px;">LEVEL ${lvl.toUpperCase()}</span>
                  <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">Percobaan Selesai: ${s.percobaan || 0} kali</div>
                </div>
                <div style="text-align:right;">
                  ${sudahDikerjakan ? `
                    <div style="font-size:1.2rem;font-weight:800;color:var(--cyan-neon);font-family:var(--font-mono);">${s.tertinggi.toLocaleString("id-ID")} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400;">/ ${maksNyata.toLocaleString("id-ID")}</span></div>
                    <div style="font-size:0.75rem;color:var(--green-neon);font-weight:600;">Pencapaian: ${pct}%</div>
                  ` : `
                    <div style="font-size:0.95rem;color:var(--text-dim);font-weight:600;">Belum dikerjakan</div>
                  `}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      // TAB 2: PERINGKAT ONLINE
      wadahKonten.innerHTML = `
        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="btn-sekunder ${filterPeringkatLevel === 'easy' ? 'aktif' : ''}" style="${filterPeringkatLevel === 'easy' ? 'background:#ffd23f;color:#3b1b00;' : ''}" id="btn-flt-easy">Level Easy</button>
          <button class="btn-sekunder ${filterPeringkatLevel === 'normal' ? 'aktif' : ''}" style="${filterPeringkatLevel === 'normal' ? 'background:#ffd23f;color:#3b1b00;' : ''}" id="btn-flt-normal">Level Normal</button>
          <button class="btn-sekunder ${filterPeringkatLevel === 'hard' ? 'aktif' : ''}" style="${filterPeringkatLevel === 'hard' ? 'background:#ffd23f;color:#3b1b00;' : ''}" id="btn-flt-hard">Level Hard</button>
        </div>

        <div id="wadah-tabel-peringkat" style="min-height:200px;display:flex;align-items:center;justify-content:center;">
          <div style="color:var(--text-muted);font-size:0.9rem;">Memuat data peringkat...</div>
        </div>
      `;

      // Event filter level
      ["easy", "normal", "hard"].forEach(l => {
        const b = document.getElementById(`btn-flt-${l}`);
        if (b) {
          b.addEventListener("click", () => {
            filterPeringkatLevel = l;
            renderPapanSkor(kontainer);
          });
        }
      });

      // Muat data dari backend Laravel
      if (window.LayananData) {
        window.LayananData.ambilPeringkat(jenjang, filterPeringkatLevel)
          .then(res => {
            const wadahTabel = document.getElementById("wadah-tabel-peringkat");
            if (!wadahTabel) return;

            const daftar = res.daftar || [];
            const skorPemain = skorObj[filterPeringkatLevel] ? skorObj[filterPeringkatLevel].tertinggi : 0;
            const namaPemain = dataPemain.profil.nama;
            const kunciSaya = dataPemain.playerKey || (window.LayananData.ambilPlayerKey ? window.LayananData.ambilPlayerKey() : "");

            // Cocokkan entri milik pengguna saat ini berdasarkan flag server `adalahSaya` atau playerKey
            const adalahEntriSaya = (item) =>
              item.adalahSaya === true || (!!kunciSaya && !!item.playerKey && item.playerKey === kunciSaya);

            let daftarLengkap = [...daftar];
            const sudahAda = daftarLengkap.some(adalahEntriSaya);

            if (!sudahAda && skorPemain > 0) {
              daftarLengkap.push({
                nama: namaPemain,
                avatar: dataPemain.profil.avatar,
                kelas: dataPemain.profil.kelas,
                skor: skorPemain,
                tanggal: "Hari ini",
                adalahSaya: true
              });
            }

            if (daftarLengkap.length === 0) {
              wadahTabel.innerHTML = `
                <div class="kartu-status" style="width:100%;flex-direction:column;text-align:center;padding:28px 20px;gap:10px;">
                  <div style="font-weight:800;font-size:1rem;color:var(--text-main);">Belum ada skor tercatat untuk ${labelJenjang} · Level ${filterPeringkatLevel.toUpperCase()}</div>
                  <p style="margin:0;font-size:0.85rem;color:var(--text-muted);">Selesaikan latihan kuis level ini untuk menjadi pemain pertama di papan peringkat!</p>
                  <a href="#/soal/${filterPeringkatLevel}/info" class="btn-primer" style="margin-top:4px;text-decoration:none;">
                    <span>Mulai Kuis Level ${filterPeringkatLevel.toUpperCase()}</span>
                  </a>
                </div>
              `;
              return;
            }

            daftarLengkap.sort((a, b) => b.skor - a.skor);

            wadahTabel.innerHTML = `
              <div class="tabel-wadah-responsif">
                <table class="tabel-peringkat">
                  <thead>
                    <tr>
                      <th style="width:68px;">Pos</th>
                      <th>Pemain</th>
                      <th>Kelas</th>
                      <th style="text-align:right;">Skor</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${daftarLengkap.map((item, idx) => {
                      const rank = idx + 1;
                      let rankBadge = rank;
                      if (rank === 1) rankBadge = `<span class="medali-rank medali-emas">${ikonInline("medal")}<span>1</span></span>`;
                      else if (rank === 2) rankBadge = `<span class="medali-rank medali-perak">${ikonInline("medal")}<span>2</span></span>`;
                      else if (rank === 3) rankBadge = `<span class="medali-rank medali-perunggu">${ikonInline("medal")}<span>3</span></span>`;

                      const isUser = adalahEntriSaya(item);

                      return `
                        <tr class="${isUser ? 'baris-pemain-asli' : ''}">
                          <td>${rankBadge}</td>
                          <td>
                            <div style="display:flex;align-items:center;gap:8px;">
                              <span class="avatar-mini">${ambilAvatarSvg(item.avatar)}</span>
                              <span>${escapeHtml(item.nama)} ${isUser ? '<strong>(Anda)</strong>' : ''}</span>
                            </div>
                          </td>
                          <td>Kelas ${item.kelas || '-'}</td>
                          <td style="text-align:right;font-family:var(--font-mono);font-weight:700;">
                            ${item.skor.toLocaleString("id-ID")}
                          </td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              </div>
            `;
          })
          .catch(err => {
            const wadahTabel = document.getElementById("wadah-tabel-peringkat");
            if (wadahTabel) {
              wadahTabel.innerHTML = `<div style="text-align:center;color:var(--orange-neon);padding:20px;">Sambungkan internet untuk melihat peringkat.</div>`;
            }
          });
      }
    }
  }

  // =========================================================================
  // 13. MODAL POPUP (PENGATURAN, PROFIL GUEST, RESET DATA, LIGHTBOX)
  // =========================================================================
  function inisialisasiModal() {
    // 1. Popup Pengaturan
    const btnGear = document.getElementById("btn-pengaturan");
    const modalPengaturan = document.getElementById("modal-pengaturan");
    const btnTutupPengaturan = document.getElementById("btn-tutup-pengaturan");

    if (btnGear && modalPengaturan) {
      btnGear.addEventListener("click", () => {
        bukaModal(modalPengaturan);
        sinkronkanNilaiPengaturan();
      });
    }

    if (btnTutupPengaturan && modalPengaturan) {
      btnTutupPengaturan.addEventListener("click", () => {
        tutupModal(modalPengaturan);
      });
    }

    // Slider Backsound & Klik (Real-time updates & Mute)
    const sliderBacksound = document.getElementById("slider-vol-backsound");
    const sliderKlik = document.getElementById("slider-vol-klik");
    const iconBacksound = document.getElementById("icon-vol-backsound");
    const iconKlik = document.getElementById("icon-vol-klik");

    if (sliderBacksound) {
      sliderBacksound.addEventListener("input", function () {
        AudioManager.setVolumeBacksound(this.value);
        if (iconBacksound) {
          iconBacksound.innerHTML = parseFloat(this.value) <= 0 ? SVG_ICONS.volumeX : SVG_ICONS.volume2;
        }
      });
    }

    if (sliderKlik) {
      sliderKlik.addEventListener("input", function () {
        AudioManager.setVolumeKlik(this.value);
        if (iconKlik) {
          iconKlik.innerHTML = parseFloat(this.value) <= 0 ? SVG_ICONS.volumeX : SVG_ICONS.volume2;
        }
      });
    }

    // 2. Tombol Profil / Akun Guest di Pengaturan
    const btnBukaProfil = document.getElementById("btn-buka-profil-modal");
    const modalProfil = document.getElementById("modal-profil");
    const btnTutupProfil = document.getElementById("btn-tutup-profil");

    if (btnBukaProfil && modalProfil) {
      btnBukaProfil.addEventListener("click", () => {
        tutupModal(modalPengaturan);
        bukaModal(modalProfil);
        isiFormProfil();
      });
    }

    if (btnTutupProfil && modalProfil) {
      btnTutupProfil.addEventListener("click", () => {
        tutupModal(modalProfil);
      });
    }

    // 3. Kartu Profil: ketuk avatar/nama di bar atas
    const navKiri = document.getElementById("nav-kiri");
    const modalKartuProfil = document.getElementById("modal-kartu-profil");
    const isiKartuProfil = document.getElementById("kartu-profil-isi");
    const btnTutupKartuProfil = document.getElementById("btn-tutup-kartu-profil");

    function bukaKartuProfil() {
      if (!modalKartuProfil || !isiKartuProfil) return;
      if (!dataPemain.profil.noTeknisi) {
        dataPemain.profil.noTeknisi = "TKN-" + String(1000 + Math.floor(Math.random() * 9000));
        simpanDataPemain();
      }
      isiKartuProfil.innerHTML = htmlKartuProfil(dataPemain);
      modalKartuProfil.scrollTop = 0;
      const lembar = modalKartuProfil.querySelector(".kp-lembar");
      if (lembar) lembar.scrollTop = 0;
      bukaModal(modalKartuProfil);
    }

    if (navKiri) {
      navKiri.addEventListener("click", bukaKartuProfil);
      navKiri.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bukaKartuProfil(); }
      });
    }
    if (btnTutupKartuProfil) btnTutupKartuProfil.addEventListener("click", () => tutupModal(modalKartuProfil));
    if (modalKartuProfil) {
      modalKartuProfil.addEventListener("click", (e) => {
        if (e.target === modalKartuProfil) tutupModal(modalKartuProfil);
        const aksi = e.target.closest("[data-aksi]");
        const lencana = e.target.closest("[data-lencana]");
        if (aksi && aksi.dataset.aksi === "edit") {
          tutupModal(modalKartuProfil);
          bukaModal(modalProfil);
          isiFormProfil();
        } else if (aksi && aksi.dataset.aksi === "pengaturan") {
          tutupModal(modalKartuProfil);
          bukaModal(modalPengaturan);
          sinkronkanNilaiPengaturan();
        } else if (lencana) {
          const nama = lencana.getAttribute("aria-label") || "";
          const buka = lencana.classList.contains("terbuka");
          tampilkanToast((buka ? "Lencana terbuka — " : "Terkunci — ") + nama);
        }
      });
    }

    // Sub-Form Profil Pemain (hanya ubah nama & avatar; jenjang/kelas dipilih saat daftar)
    const formProfil = document.getElementById("form-edit-profil");
    const inputNama = document.getElementById("input-nama-pemain");
    const avatarGrid = document.getElementById("grid-pilih-avatar-wadah");
    let avatarDipilih = dataPemain.profil.avatar;

    function isiFormProfil() {
      if (inputNama) inputNama.value = dataPemain.profil.nama;
      avatarDipilih = dataPemain.profil.avatar;
      renderGridAvatar();
    }

    function renderGridAvatar() {
      if (!avatarGrid) return;
      const avatars = (window.CONFIG && window.CONFIG.AVATAR_LIST) || [];
      avatarGrid.innerHTML = avatars.map(av => `
        <button type="button" class="btn-pilih-avatar ${av.id === avatarDipilih ? 'terpilih' : ''}" data-avatar="${av.id}">
          ${ambilAvatarSvg(av.id)}
          <span>${av.nama}</span>
        </button>
      `).join("");

      avatarGrid.querySelectorAll(".btn-pilih-avatar").forEach(btn => {
        btn.addEventListener("click", function () {
          avatarDipilih = this.getAttribute("data-avatar");
          renderGridAvatar();
        });
      });
    }

    if (formProfil) {
      formProfil.addEventListener("submit", function (e) {
        e.preventDefault();
        // Validasi Nama: 2 - 15 karakter, spasi awal dan akhir dihapus (Bagian 1.d)
        const namaMentah = (inputNama.value || "").trim();
        if (namaMentah.length < 2 || namaMentah.length > 15) {
          tampilkanToast("Panjang nama harus antara 2 sampai 15 karakter!");
          return;
        }

        // Karakter berbahaya dibersihkan
        const namaAman = namaMentah.replace(/[<>&"'/]/g, "");

        dataPemain.profil.nama = namaAman;
        dataPemain.profil.avatar = avatarDipilih;

        simpanDataPemain();
        tutupModal(modalProfil);
        tampilkanToast("Profil berhasil diperbarui!");
        tanganiRute();
      });
    }

    // 3. Tombol Masuk / Daftar atau Keluar Akun di Pengaturan
    const btnAkunAuth = document.getElementById("btn-akun-auth-modal");
    if (btnAkunAuth) {
      btnAkunAuth.addEventListener("click", () => {
        if (dataPemain && dataPemain.username) {
          window.tampilkanKonfirmasi(
            "Keluar dari Akun?",
            `Keluar dari akun @${dataPemain.username}? Kamu bisa masuk kembali kapan saja.`,
            async () => {
              if (window.LayananData && typeof window.LayananData.keluarAkun === "function") {
                await window.LayananData.keluarAkun();
              }
              try {
                localStorage.removeItem((window.CONFIG && window.CONFIG.KUNCI_STORAGE) || "rakitpc_data");
              } catch (e) {}
              if (window.LARAVEL_CONFIG) window.LARAVEL_CONFIG.authPlayer = null;
              dataPemain = buatStateAwal();
              perbaruiNavbar();
              tutupModal(modalPengaturan);
              tampilkanToast("Berhasil keluar dari akun.");
              tampilkanLayarLogin("masuk");
            }
          );
        } else {
          tutupModal(modalPengaturan);
          tampilkanLayarLogin("daftar");
        }
      });
    }
  }

  function sinkronkanNilaiPengaturan() {
    const sBack = document.getElementById("slider-vol-backsound");
    const sKlik = document.getElementById("slider-vol-klik");
    const iBack = document.getElementById("icon-vol-backsound");
    const iKlik = document.getElementById("icon-vol-klik");
    const statusAkunEl = document.getElementById("pengaturan-status-akun");
    const ikonBtnAkun = document.getElementById("ikon-btn-akun-auth");
    const teksBtnAkun = document.getElementById("teks-btn-akun-auth");

    if (sBack) {
      sBack.value = dataPemain.pengaturan.volBacksound;
      if (iBack) iBack.innerHTML = dataPemain.pengaturan.volBacksound <= 0 ? SVG_ICONS.volumeX : SVG_ICONS.volume2;
    }
    if (sKlik) {
      sKlik.value = dataPemain.pengaturan.volKlik;
      if (iKlik) iKlik.innerHTML = dataPemain.pengaturan.volKlik <= 0 ? SVG_ICONS.volumeX : SVG_ICONS.volume2;
    }
    if (statusAkunEl && teksBtnAkun) {
      if (dataPemain && dataPemain.username) {
        statusAkunEl.textContent = `Masuk sebagai @${dataPemain.username}`;
        if (ikonBtnAkun) ikonBtnAkun.innerHTML = SVG_ICONS.logout;
        teksBtnAkun.textContent = "Keluar Akun";
      } else {
        statusAkunEl.textContent = "Mode belajar tanpa akun (Tamu)";
        if (ikonBtnAkun) ikonBtnAkun.innerHTML = SVG_ICONS.key;
        teksBtnAkun.textContent = "Masuk / Daftar Akun";
      }
    }
  }

  function bukaModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("terbuka");
  }

  function tutupModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("terbuka");
  }

  // Dialog Konfirmasi Modal Universal
  window.tampilkanKonfirmasi = function (judul, pesan, onSetuju) {
    const modal = document.getElementById("modal-konfirmasi");
    const elJudul = document.getElementById("konfirmasi-judul");
    const elPesan = document.getElementById("konfirmasi-pesan");
    const btnBatal = document.getElementById("btn-konfirmasi-batal");
    const btnYa = document.getElementById("btn-konfirmasi-ya");

    if (!modal) return;

    elJudul.textContent = judul;
    elPesan.textContent = pesan;
    bukaModal(modal);

    const onBatal = () => {
      tutupModal(modal);
      bersihkanListener();
    };

    const onEksekusi = () => {
      tutupModal(modal);
      bersihkanListener();
      if (onSetuju) onSetuju();
    };

    function bersihkanListener() {
      btnBatal.removeEventListener("click", onBatal);
      btnYa.removeEventListener("click", onEksekusi);
    }

    btnBatal.addEventListener("click", onBatal);
    btnYa.addEventListener("click", onEksekusi);
  };

  // Lightbox Gambar (Zoom foto materi dan soal di HP - Bagian 6)
  window.bukaLightbox = function (urlFoto, judul) {
    const modal = document.getElementById("modal-lightbox");
    const imgEl = document.getElementById("lightbox-img");
    const teksEl = document.getElementById("lightbox-caption");

    if (!modal || !imgEl) return;
    imgEl.src = urlFoto;
    if (teksEl) teksEl.textContent = judul || "";
    bukaModal(modal);
  };

  function tutupLightbox() {
    const modal = document.getElementById("modal-lightbox");
    if (modal) tutupModal(modal);
  }

  // =========================================================================
  // 14. LAYAR LOGIN / DAFTAR SETELAH COVER (ANIMASI PESAWAT TEMPUR)
  // =========================================================================
  let animasiPesawatLogin = null;
  let modeAuthAktif = "daftar";

  function terapkanDataAkun(payload) {
    if (!payload || !payload.profil) return;
    const bawaan = buatStateAwal();
    dataPemain = {
      ...bawaan,
      ...payload,
      profil: { ...bawaan.profil, ...payload.profil },
      pengaturan: { ...bawaan.pengaturan, ...(payload.pengaturan || {}) },
      skor: { ...bawaan.skor, ...(payload.skor || {}) },
    };
    if (payload.playerKey && window.LayananData && typeof window.LayananData.aturPlayerKey === "function") {
      window.LayananData.aturPlayerKey(payload.playerKey);
    }
    try {
      if (penyimpananTersedia) {
        const kunci = (window.CONFIG && window.CONFIG.KUNCI_STORAGE) || "rakitpc_data";
        localStorage.setItem(kunci, JSON.stringify(dataPemain));
      }
    } catch (e) {}
    perbaruiNavbar();
  }

  function aturTabAuth(mode) {
    modeAuthAktif = mode === "masuk" ? "masuk" : "daftar";
    const tabDaftar = document.getElementById("tab-auth-daftar");
    const tabMasuk = document.getElementById("tab-auth-masuk");
    const grupNama = document.getElementById("grup-nama-panggilan");
    const grupJenjangKelas = document.getElementById("grup-jenjang-kelas");
    const hintUsername = document.getElementById("hint-username");
    const hintPassword = document.getElementById("hint-password");
    const inputPass = document.getElementById("auth-password");
    const teksSubmit = document.getElementById("teks-auth-submit");
    const errorBox = document.getElementById("auth-pesan-error");

    const adalahDaftar = modeAuthAktif === "daftar";

    if (tabDaftar) {
      tabDaftar.classList.toggle("aktif", adalahDaftar);
      tabDaftar.setAttribute("aria-selected", String(adalahDaftar));
    }
    if (tabMasuk) {
      tabMasuk.classList.toggle("aktif", !adalahDaftar);
      tabMasuk.setAttribute("aria-selected", String(!adalahDaftar));
    }
    if (grupNama) grupNama.hidden = !adalahDaftar;
    if (grupJenjangKelas) grupJenjangKelas.hidden = !adalahDaftar;
    if (hintUsername) hintUsername.hidden = !adalahDaftar;
    if (hintPassword) hintPassword.hidden = !adalahDaftar;
    if (inputPass) {
      inputPass.type = "password";
      inputPass.setAttribute("autocomplete", adalahDaftar ? "new-password" : "current-password");
    }
    const btnMata = document.getElementById("btn-toggle-password");
    if (btnMata) {
      btnMata.classList.remove("sandi-terlihat");
      btnMata.setAttribute("aria-pressed", "false");
      btnMata.setAttribute("aria-label", "Tampilkan password");
    }
    if (teksSubmit) teksSubmit.textContent = adalahDaftar ? "Buat akun" : "Masuk";
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }
  }

  function tampilkanLayarLogin(modeAwal = "daftar") {
    const layarLogin = document.getElementById("layar-login");
    if (!layarLogin) {
      navigasiKe("#/beranda");
      return;
    }
    aturTabAuth(modeAwal);
    layarLogin.classList.remove("tersembunyi");
    layarLogin.scrollTop = 0;
    if (animasiPesawatLogin) animasiPesawatLogin.mulai();
  }

  function tutupLayarLogin() {
    const layarLogin = document.getElementById("layar-login");
    if (layarLogin) layarLogin.classList.add("tersembunyi");
    if (animasiPesawatLogin) animasiPesawatLogin.hentikan();
  }

  function inisialisasiLayarLogin() {
    const layarLogin = document.getElementById("layar-login");
    if (!layarLogin) return;

    const kanvas = document.getElementById("kanvas-pesawat-login");
    animasiPesawatLogin = buatAnimasiPesawat(kanvas);

    const tabDaftar = document.getElementById("tab-auth-daftar");
    const tabMasuk = document.getElementById("tab-auth-masuk");
    const formAuth = document.getElementById("form-auth");
    const inputNama = document.getElementById("auth-nama");
    const selectAuthJenjang = document.getElementById("auth-jenjang");
    const selectAuthKelas = document.getElementById("auth-kelas");
    const inputUser = document.getElementById("auth-username");
    const inputPass = document.getElementById("auth-password");
    const btnMata = document.getElementById("btn-toggle-password");
    const btnSubmit = document.getElementById("btn-auth-submit");
    const teksSubmit = document.getElementById("teks-auth-submit");
    const btnTamu = document.getElementById("btn-lanjut-tanpa-akun");
    const errorBox = document.getElementById("auth-pesan-error");

    function perbaruiOpsiKelasDaftar(jenjang, kelasDipilih) {
      if (!selectAuthKelas) return;
      const daftarKelas = jenjang === "smp" ? [7, 8, 9] : [10, 11, 12];
      const target = daftarKelas.includes(Number(kelasDipilih)) ? Number(kelasDipilih) : daftarKelas[0];
      selectAuthKelas.innerHTML = daftarKelas
        .map((k) => `<option value="${k}" ${k === target ? "selected" : ""}>Kelas ${k}</option>`)
        .join("");
    }

    if (selectAuthJenjang) {
      selectAuthJenjang.value = dataPemain?.profil?.jenjang || "smp";
      perbaruiOpsiKelasDaftar(selectAuthJenjang.value, dataPemain?.profil?.kelas || 7);
      selectAuthJenjang.addEventListener("change", function () {
        perbaruiOpsiKelasDaftar(this.value);
      });
    }

    function tampilkanErrorAuth(pesan) {
      if (!errorBox) return;
      errorBox.textContent = pesan;
      errorBox.hidden = false;
    }

    if (tabDaftar) tabDaftar.addEventListener("click", () => aturTabAuth("daftar"));
    if (tabMasuk) tabMasuk.addEventListener("click", () => aturTabAuth("masuk"));

    if (btnMata && inputPass) {
      btnMata.addEventListener("click", () => {
        const tampilkan = inputPass.type === "password";
        inputPass.type = tampilkan ? "text" : "password";
        btnMata.classList.toggle("sandi-terlihat", tampilkan);
        btnMata.setAttribute("aria-pressed", String(tampilkan));
        btnMata.setAttribute("aria-label", tampilkan ? "Sembunyikan password" : "Tampilkan password");
      });
    }

    if (btnTamu) {
      btnTamu.addEventListener("click", () => {
        if (selectAuthJenjang && selectAuthKelas && !dataPemain.username) {
          dataPemain.profil.jenjang = selectAuthJenjang.value;
          dataPemain.profil.kelas = parseInt(selectAuthKelas.value, 10) || 7;
          simpanDataPemain();
        }
        tutupLayarLogin();
        navigasiKe("#/beranda");
        tanganiRute();
      });
    }

    if (formAuth) {
      formAuth.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (errorBox) {
          errorBox.hidden = true;
          errorBox.textContent = "";
        }

        const namaPanggilan = (inputNama ? inputNama.value : "").trim();
        const jenjang = selectAuthJenjang ? selectAuthJenjang.value : "smp";
        const kelas = selectAuthKelas ? parseInt(selectAuthKelas.value, 10) : 7;
        const username = (inputUser ? inputUser.value : "").trim().toLowerCase();
        const password = inputPass ? inputPass.value : "";

        if (modeAuthAktif === "daftar") {
          if (namaPanggilan.length < 2 || namaPanggilan.length > 15) {
            tampilkanErrorAuth("Nama panggilan harus terdiri dari 2 sampai 15 karakter.");
            return;
          }
          if (!/^[a-z0-9._]{3,30}$/.test(username)) {
            tampilkanErrorAuth("Username hanya boleh huruf kecil, angka, titik (.), atau garis bawah (_) minimal 3 karakter.");
            return;
          }
          if (password.length < 6) {
            tampilkanErrorAuth("Password minimal 6 karakter.");
            return;
          }
        } else {
          if (!username) {
            tampilkanErrorAuth("Silakan isi username terlebih dahulu.");
            return;
          }
          if (!password) {
            tampilkanErrorAuth("Silakan isi password terlebih dahulu.");
            return;
          }
        }

        if (btnSubmit) btnSubmit.disabled = true;
        if (teksSubmit) teksSubmit.textContent = modeAuthAktif === "daftar" ? "Membuat akun..." : "Memeriksa...";

        try {
          const hasil =
            modeAuthAktif === "daftar"
              ? await window.LayananData.daftarAkun({ namaPanggilan, username, password, jenjang, kelas })
              : await window.LayananData.masukAkun({ username, password });

          if (hasil && hasil.data) {
            terapkanDataAkun(hasil.data);
          }
          formAuth.reset();
          if (selectAuthJenjang) perbaruiOpsiKelasDaftar(selectAuthJenjang.value);
          tutupLayarLogin();
          tampilkanToast((hasil && hasil.pesan) || "Berhasil masuk!");
          navigasiKe("#/beranda");
          tanganiRute();
        } catch (err) {
          tampilkanErrorAuth((err && err.message) || "Gagal terhubung ke server Laravel.");
        } finally {
          if (btnSubmit) btnSubmit.disabled = false;
          if (teksSubmit) teksSubmit.textContent = modeAuthAktif === "daftar" ? "Buat akun" : "Masuk";
        }
      });
    }
  }

  // =========================================================================
  // 14b. LAYAR PEMBUKA ("TEKAN UNTUK MULAI" - BAGIAN E)
  // =========================================================================
  function inisialisasiLayarPembuka() {
    const layarPembuka = document.getElementById("layar-pembuka");
    const btnMulai = document.getElementById("btn-mulai-pembuka");

    if (!btnMulai || !layarPembuka) return;

    btnMulai.addEventListener("click", () => {
      // 1. Aktifkan Audio Context & mulai backsound loop
      AudioManager.aktifkanAudioContext();
      AudioManager.playKlik();

      // 2. Efek Power-on singkat (Bagian E)
      btnMulai.style.transform = "scale(0.95)";
      btnMulai.style.boxShadow = "0 0 50px #2de2c8, 0 0 100px #fff";

      setTimeout(() => {
        AudioManager.playBacksound();
        layarPembuka.classList.add("tersembunyi");

        // Setelah cover: tampilkan halaman Login/Daftar jika belum login akun
        const sudahLogin = !!(dataPemain && dataPemain.username);
        if (sudahLogin) {
          navigasiKe("#/beranda");
          tanganiRute();
        } else {
          tampilkanLayarLogin("daftar");
        }
      }, 700);
    });
  }

  // =========================================================================
  // 15. INISIALISASI UTAMA SAAT DOKUMEN SIAP
  // =========================================================================
  function inisialisasiAplikasi() {
    muatDaftarFoto(); // asinkron; selesai jauh sebelum pemain membuka materi/kuis
    // 1. Muat data penyimpanan lokal lalu sinkronkan dengan sesi/server Laravel
    muatDataPemain();
    if (window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.authPlayer) {
      terapkanDataAkun(window.LARAVEL_CONFIG.authPlayer);
    } else {
      if (dataPemain && dataPemain.username) {
        delete dataPemain.username;
        dataPemain.isAuthenticated = false;
      }
      muatDariServerLaravel();
    }

    // 2. Siapkan sistem audio
    AudioManager.inisialisasi();

    // 3. Setup event delegation untuk semua suara klik (Bagian D)
    document.addEventListener("click", (e) => {
      const targetBtn = e.target.closest("button, a, .tab-nav, .btn-opsi-jawaban, input[type='range']");
      if (targetBtn) {
        AudioManager.playKlik();
      }
    });

    // 4. Setup Tombol Back HP & Intersepsi Riwayat (tanpa double-render)
    window.addEventListener("popstate", () => {
      const olehKode = navigasiProgramMenunggu;
      navigasiProgramMenunggu = false;

      // Cek apakah ada modal terbuka, jika ya tutup modal dulu
      const modalTerbuka = document.querySelector(".modal-overlay.terbuka");
      if (modalTerbuka) {
        modalTerbuka.classList.remove("terbuka");
        history.pushState(null, "", ruteSekarang);
        return;
      }

      // Jika sedang berada di dalam kuis aktif, tampilkan konfirmasi keluar
      if (document.body.classList.contains("mode-kuis-aktif")) {
        // Perpindahan oleh kode (mis. kuis selesai -> halaman hasil): biarkan "hashchange" yang memprosesnya
        if (olehKode) return;
        window.tampilkanKonfirmasi(
          "Keluar dari Kuis?",
          "Keluar? Progres dan poin level ini akan hilang.",
          () => {
            KuisEngine.hentikanTimer();
            document.body.classList.remove("mode-kuis-aktif");
            navigasiKe("#/soal");
          }
        );
        // Pulihkan hash kuis agar tidak langsung keluar jika pemain membatalkan
        history.pushState(null, "", ruteSekarang);
        return;
      }
    });

    window.addEventListener("hashchange", tanganiRute);

    // 5. Sinkronisasi seluruh antrean skor offline (saat online kembali & saat startup)
    async function sinkronkanAntreanOffline() {
      if (!dataPemain || !Array.isArray(dataPemain.antrean) || !window.LayananData || !window.LayananData.cekOnline()) return;
      const menunggu = dataPemain.antrean.filter((i) => i.status === "menunggu");
      if (menunggu.length === 0) return;

      const playerKey = dataPemain.playerKey || (window.LayananData.ambilPlayerKey ? window.LayananData.ambilPlayerKey() : undefined);
      let berhasil = 0;
      for (const item of menunggu) {
        try {
          await window.LayananData.kirimSkor(item.jenjang, item.level, {
            playerKey,
            nama: dataPemain.profil.nama,
            avatar: dataPemain.profil.avatar,
            kelas: dataPemain.profil.kelas,
            skor: item.skor
          });
          item.status = "tersinkron";
          berhasil++;
        } catch (e) {
          // Hentikan bila server masih tidak terjangkau; akan dicoba lagi nanti
          break;
        }
      }
      if (berhasil > 0) {
        simpanDataPemain();
        tampilkanToast(`${berhasil} skor antrean offline berhasil disinkronkan!`);
      }
    }

    window.addEventListener("online", () => {
      perbaruiIndikatorOnline();
      tampilkanToast("Koneksi tersambung: Mode Online aktif.");
      sinkronkanAntreanOffline();
    });

    window.addEventListener("offline", () => {
      perbaruiIndikatorOnline();
      tampilkanToast("Koneksi terputus: Berjalan dalam Mode Offline.");
    });

    // 6. Inisialisasi Komponen, Layar Login, & Layar Pembuka
    inisialisasiModal();
    inisialisasiLayarLogin();
    inisialisasiLayarPembuka();
    perbaruiNavbar();
    perbaruiIndikatorOnline();
    sinkronkanAntreanOffline();

    // 7. Pendaftaran Service Worker (Bonus PWA - hanya jika http/https dan dibungkus try/catch - Bagian A)
    // Service worker hanya di web publik: bukan di localhost (dev) dan bukan di dalam APK (Capacitor)
    const diAplikasiAndroid = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
    const diLocalhost = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
    if ((window.location.protocol === "http:" || window.location.protocol === "https:") && !diAplikasiAndroid && !diLocalhost) {
      try {
        if ("serviceWorker" in navigator) {
          navigator.serviceWorker.register("sw.js").catch(() => {});
        }
      } catch (e) {}
    }

    // Setiap kali dibuka atau di-refresh: tampilkan layar pembuka dulu (Bagian D & E)
    // Jangan langsung render konten sebelum pemain menyentuh layar pembuka
  }

  // Jalankan inisialisasi saat DOM siap
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inisialisasiAplikasi);
  } else {
    inisialisasiAplikasi();
  }
})();
