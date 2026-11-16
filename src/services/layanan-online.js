// src/services/layanan-online.js
// Lapisan Layanan Data Online (Versi SIMULASI)
// Catatan: app.js tidak boleh mengakses data server palsu secara langsung,
// seluruh komunikasi online HARUS melewati objek LayananData ini.
//
// TODO (Jika Migrasi ke Server Sungguhan):
// 1. Ubah CONFIG.MODE_ONLINE = "nyata" di src/config/config.js
// 2. Isi BASE_API_URL dengan alamat server backend (misal: "https://api.sekolah.sch.id/rakitpc")
// 3. Ganti implementasi Promise simulasi di bawah dengan fetch() / axios HTTP request riil.
// 4. Catatan penting: navigator.onLine pada browser hanya memeriksa konektivitas antarmuka jaringan lokal,
//    bukan jaminan tersambung ke internet global. Pada server nyata, implementasikan heartbeat ping / healthcheck.

(function () {
  const KUNCI_SERVER_PALSU = (window.CONFIG && window.CONFIG.KUNCI_SERVER_PALSU) || "rakitpc_server_palsu";

  // Data 10 Siswa Karangan (Simulasi Leaderboard) per Jenjang & Level
  const SISWA_SIMULASI_DEFAULT = {
    smp: {
      easy: [
        { nama: "Fajar Pratama", avatar: "cowok1", kelas: 8, skor: 35000, tanggal: "2026-10-10" },
        { nama: "Nadia Rahma", avatar: "cewek1", kelas: 7, skor: 34000, tanggal: "2026-10-11" },
        { nama: "Budi Santoso", avatar: "cowok3", kelas: 9, skor: 33000, tanggal: "2026-10-09" },
        { nama: "Siti Nurhaliza", avatar: "cewek2", kelas: 7, skor: 31000, tanggal: "2026-10-12" },
        { nama: "Rian Hidayat", avatar: "cowok2", kelas: 8, skor: 29000, tanggal: "2026-10-08" },
        { nama: "Dewi Lestari", avatar: "cewek3", kelas: 8, skor: 28000, tanggal: "2026-10-07" },
        { nama: "Dimas Anggara", avatar: "cowok2", kelas: 9, skor: 26000, tanggal: "2026-10-06" },
        { nama: "Aulia Putri", avatar: "cewek1", kelas: 7, skor: 25000, tanggal: "2026-10-05" },
        { nama: "Eko Prasetyo", avatar: "cowok3", kelas: 9, skor: 22000, tanggal: "2026-10-04" },
        { nama: "Zahra Amelia", avatar: "cewek2", kelas: 8, skor: 20000, tanggal: "2026-10-03" }
      ],
      normal: [
        { nama: "Fajar Pratama", avatar: "cowok1", kelas: 8, skor: 33000, tanggal: "2026-10-11" },
        { nama: "Budi Santoso", avatar: "cowok3", kelas: 9, skor: 31000, tanggal: "2026-10-10" },
        { nama: "Nadia Rahma", avatar: "cewek1", kelas: 7, skor: 29000, tanggal: "2026-10-12" },
        { nama: "Rian Hidayat", avatar: "cowok2", kelas: 8, skor: 27000, tanggal: "2026-10-09" },
        { nama: "Dimas Anggara", avatar: "cowok2", kelas: 9, skor: 25000, tanggal: "2026-10-08" },
        { nama: "Siti Nurhaliza", avatar: "cewek2", kelas: 7, skor: 23000, tanggal: "2026-10-07" },
        { nama: "Dewi Lestari", avatar: "cewek3", kelas: 8, skor: 21000, tanggal: "2026-10-06" },
        { nama: "Eko Prasetyo", avatar: "cowok3", kelas: 9, skor: 19000, tanggal: "2026-10-05" },
        { nama: "Aulia Putri", avatar: "cewek1", kelas: 7, skor: 17000, tanggal: "2026-10-04" },
        { nama: "Zahra Amelia", avatar: "cewek2", kelas: 8, skor: 15000, tanggal: "2026-10-03" }
      ],
      hard: [
        { nama: "Budi Santoso", avatar: "cowok3", kelas: 9, skor: 32000, tanggal: "2026-10-12" },
        { nama: "Fajar Pratama", avatar: "cowok1", kelas: 8, skor: 29000, tanggal: "2026-10-11" },
        { nama: "Dimas Anggara", avatar: "cowok2", kelas: 9, skor: 27000, tanggal: "2026-10-10" },
        { nama: "Rian Hidayat", avatar: "cowok2", kelas: 8, skor: 24000, tanggal: "2026-10-09" },
        { nama: "Nadia Rahma", avatar: "cewek1", kelas: 7, skor: 22000, tanggal: "2026-10-08" },
        { nama: "Siti Nurhaliza", avatar: "cewek2", kelas: 7, skor: 20000, tanggal: "2026-10-07" },
        { nama: "Dewi Lestari", avatar: "cewek3", kelas: 8, skor: 18000, tanggal: "2026-10-06" },
        { nama: "Eko Prasetyo", avatar: "cowok3", kelas: 9, skor: 16000, tanggal: "2026-10-05" },
        { nama: "Aulia Putri", avatar: "cewek1", kelas: 7, skor: 14000, tanggal: "2026-10-04" },
        { nama: "Zahra Amelia", avatar: "cewek2", kelas: 8, skor: 12000, tanggal: "2026-10-03" }
      ]
    },
    sma: {
      easy: [
        { nama: "Kevin Wijaya (TKJ)", avatar: "motherboard", kelas: 12, skor: 35000, tanggal: "2026-10-11" },
        { nama: "Alifia Zahran", avatar: "gpu", kelas: 11, skor: 35000, tanggal: "2026-10-12" },
        { nama: "Bagas Wicaksono", avatar: "cpu", kelas: 11, skor: 34000, tanggal: "2026-10-10" },
        { nama: "Putri Anggraini", avatar: "ram", kelas: 10, skor: 33000, tanggal: "2026-10-09" },
        { nama: "Rizky Ramadhan", avatar: "ssd", kelas: 12, skor: 31000, tanggal: "2026-10-08" },
        { nama: "Farhan Hakim", avatar: "kipas", kelas: 10, skor: 30000, tanggal: "2026-10-07" },
        { nama: "Clarissa Maharani", avatar: "cpu", kelas: 11, skor: 28000, tanggal: "2026-10-06" },
        { nama: "Dani Firmansyah", avatar: "motherboard", kelas: 12, skor: 27000, tanggal: "2026-10-05" },
        { nama: "Tiara Kusuma", avatar: "ram", kelas: 10, skor: 25000, tanggal: "2026-10-04" },
        { nama: "Iqbal Maulana", avatar: "gpu", kelas: 11, skor: 24000, tanggal: "2026-10-03" }
      ],
      normal: [
        { nama: "Kevin Wijaya (TKJ)", avatar: "motherboard", kelas: 12, skor: 34000, tanggal: "2026-10-12" },
        { nama: "Bagas Wicaksono", avatar: "cpu", kelas: 11, skor: 32000, tanggal: "2026-10-11" },
        { nama: "Alifia Zahran", avatar: "gpu", kelas: 11, skor: 31000, tanggal: "2026-10-10" },
        { nama: "Rizky Ramadhan", avatar: "ssd", kelas: 12, skor: 29000, tanggal: "2026-10-09" },
        { nama: "Dani Firmansyah", avatar: "motherboard", kelas: 12, skor: 28000, tanggal: "2026-10-08" },
        { nama: "Putri Anggraini", avatar: "ram", kelas: 10, skor: 26000, tanggal: "2026-10-07" },
        { nama: "Farhan Hakim", avatar: "kipas", kelas: 10, skor: 24000, tanggal: "2026-10-06" },
        { nama: "Clarissa Maharani", avatar: "cpu", kelas: 11, skor: 22000, tanggal: "2026-10-05" },
        { nama: "Iqbal Maulana", avatar: "gpu", kelas: 11, skor: 20000, tanggal: "2026-10-04" },
        { nama: "Tiara Kusuma", avatar: "ram", kelas: 10, skor: 18000, tanggal: "2026-10-03" }
      ],
      hard: [
        { nama: "Kevin Wijaya (TKJ)", avatar: "motherboard", kelas: 12, skor: 33000, tanggal: "2026-10-12" },
        { nama: "Dani Firmansyah", avatar: "motherboard", kelas: 12, skor: 31000, tanggal: "2026-10-11" },
        { nama: "Bagas Wicaksono", avatar: "cpu", kelas: 11, skor: 29000, tanggal: "2026-10-10" },
        { nama: "Alifia Zahran", avatar: "gpu", kelas: 11, skor: 28000, tanggal: "2026-10-09" },
        { nama: "Rizky Ramadhan", avatar: "ssd", kelas: 12, skor: 26000, tanggal: "2026-10-08" },
        { nama: "Farhan Hakim", avatar: "kipas", kelas: 10, skor: 23000, tanggal: "2026-10-07" },
        { nama: "Putri Anggraini", avatar: "ram", kelas: 10, skor: 21000, tanggal: "2026-10-06" },
        { nama: "Clarissa Maharani", avatar: "cpu", kelas: 11, skor: 19000, tanggal: "2026-10-05" },
        { nama: "Iqbal Maulana", avatar: "gpu", kelas: 11, skor: 17000, tanggal: "2026-10-04" },
        { nama: "Tiara Kusuma", avatar: "ram", kelas: 10, skor: 15000, tanggal: "2026-10-03" }
      ]
    }
  };

  // Papan peringkat contoh SMK: disalin dari SMA (hanya data simulasi)
  SISWA_SIMULASI_DEFAULT.smk = JSON.parse(JSON.stringify(SISWA_SIMULASI_DEFAULT.sma));

  // Helper mengambil data server palsu dari localStorage
  function ambilDataServer() {
    try {
      const dataTersimpan = localStorage.getItem(KUNCI_SERVER_PALSU);
      if (dataTersimpan) {
        return JSON.parse(dataTersimpan);
      }
    } catch (e) {
      console.warn("Penyimpanan server palsu tidak dapat diakses, memakai memori:", e);
    }
    // Jika belum ada, simpan data simulasi default
    simpanDataServer(SISWA_SIMULASI_DEFAULT);
    return JSON.parse(JSON.stringify(SISWA_SIMULASI_DEFAULT));
  }

  // Helper menyimpan data server palsu ke localStorage
  function simpanDataServer(data) {
    try {
      localStorage.setItem(KUNCI_SERVER_PALSU, JSON.stringify(data));
    } catch (e) {
      console.warn("Gagal menulis ke server palsu localStorage:", e);
    }
  }

  // Objek Layanan Data
  const LayananData = {
    // Mengecek apakah peramban saat ini memiliki koneksi jaringan
    cekOnline() {
      return typeof navigator !== "undefined" && typeof navigator.onLine === "boolean"
        ? navigator.onLine
        : true;
    },

    // 1. Mengirim skor rekor baru ke server (Simulasi)
    // Mengembalikan Promise dengan jeda buatan 500-1000 ms
    kirimSkor(jenjang, level, skorInfo) {
      return new Promise((resolve, reject) => {
        const waktuTunggu = Math.floor(Math.random() * 500) + 500; // 500-1000 ms

        setTimeout(() => {
          if (!LayananData.cekOnline()) {
            return reject(new Error("Perangkat sedang offline. Skor dimasukkan ke antrean sinkronisasi."));
          }

          try {
            const serverData = ambilDataServer();
            if (!serverData[jenjang]) serverData[jenjang] = {};
            if (!serverData[jenjang][level]) serverData[jenjang][level] = [];

            const daftar = serverData[jenjang][level];
            const indeksAda = daftar.findIndex(item => item.nama === skorInfo.nama && item.adalahPemainAsli);

            const entriBaru = {
              nama: skorInfo.nama,
              avatar: skorInfo.avatar,
              kelas: skorInfo.kelas,
              skor: skorInfo.skor,
              tanggal: new Date().toISOString().split("T")[0],
              adalahPemainAsli: true
            };

            if (indeksAda !== -1) {
              if (skorInfo.skor > daftar[indeksAda].skor) {
                daftar[indeksAda] = entriBaru;
              }
            } else {
              daftar.push(entriBaru);
            }

            // Urutkan skor tertinggi ke terendah
            daftar.sort((a, b) => b.skor - a.skor);

            simpanDataServer(serverData);
            resolve({
              sukses: true,
              pesan: "Skor berhasil disinkronkan ke papan peringkat online simulasi!",
              data: entriBaru
            });
          } catch (err) {
            reject(err);
          }
        }, waktuTunggu);
      });
    },

    // 2. Mengambil daftar papan peringkat untuk jenjang & level tertentu
    // Mengembalikan Promise dengan jeda buatan 500-1000 ms
    ambilPeringkat(jenjang, level) {
      return new Promise((resolve, reject) => {
        const waktuTunggu = Math.floor(Math.random() * 500) + 500;

        setTimeout(() => {
          if (!LayananData.cekOnline()) {
            // Jika offline, coba kembalikan data cache lokal jika ada, atau tolak dengan status offline
            try {
              const serverData = ambilDataServer();
              const daftar = (serverData[jenjang] && serverData[jenjang][level]) || [];
              return resolve({
                online: false,
                catatan: "Sambungkan internet untuk memperbarui peringkat langsung.",
                daftar: daftar
              });
            } catch (e) {
              return reject(new Error("Sambungkan internet untuk melihat peringkat."));
            }
          }

          try {
            const serverData = ambilDataServer();
            const daftar = (serverData[jenjang] && serverData[jenjang][level]) || [];
            // Buat salinan dan urutkan
            const salinan = [...daftar].sort((a, b) => b.skor - a.skor);
            resolve({
              online: true,
              sukses: true,
              daftar: salinan
            });
          } catch (err) {
            reject(err);
          }
        }, waktuTunggu);
      });
    },

    // 3. Mengetahui status antrean sinkronisasi
    ambilStatusSinkron(antrean) {
      if (!antrean || antrean.length === 0) {
        return { total: 0, menunggu: 0, tersinkron: 0 };
      }
      const menunggu = antrean.filter(item => item.status === "menunggu").length;
      const tersinkron = antrean.filter(item => item.status === "tersinkron").length;
      return { total: antrean.length, menunggu, tersinkron };
    },

    // Reset database server palsu ke bawaan semula
    resetServerPalsu() {
      try {
        localStorage.removeItem(KUNCI_SERVER_PALSU);
        simpanDataServer(SISWA_SIMULASI_DEFAULT);
      } catch (e) {
        console.warn("Gagal mereset server palsu:", e);
      }
    }
  };

  // Ekspos ke global window
  window.LayananData = LayananData;
})();
