// resources/js/data/materi-video.js
// Daftar Video Pembelajaran YouTube terverifikasi sesuai kurikulum, jenjang (SMP, SMA/MA, SMK),
// dan kelas (7-12). Jika file lokal dengan nama <id>.mp4/.webm tersedia di public/assets/videos/,
// pemutar lokal otomatis diprioritaskan; jika tidak, video YouTube dapat diputar langsung (embed).

(function () {
  window.MATERI_VIDEO = {
    smp: [
      // --- SMP Kelas 7 ---
      {
        id: "smp7-sistem-komputer-hardware",
        youtubeId: "jwERVKkH1Dw",
        channel: "Top One Teach",
        judul: "Sistem Komputer & Perangkat Keras (Hardware) — Kelas 7",
        tingkat: "SMP Kelas 7",
        warna: "biru",
        deskripsi: "Pengenalan sistem komputer, alur Input–Proses–Output, dan fungsi komponen hardware utama sesuai kurikulum Informatika kelas 7.",
        poin: ["Alur kerja Input, Proses, dan Output", "Pengelompokan perangkat keras komputer", "Contoh nyata komponen di sekitar kita"],
        kelas: [7]
      },
      {
        id: "smp7-perangkat-keras-dasar",
        youtubeId: "tDjSTrzZvDk",
        channel: "Irwan Soetedja",
        judul: "Mengenal Perangkat Input, Proses, Output, & Penyimpanan",
        tingkat: "SMP Kelas 7",
        warna: "ungu",
        deskripsi: "Penjelasan rinci contoh perangkat masukan, pemroses (CPU & RAM), keluaran, serta penyimpanan data (HDD/SSD).",
        poin: ["Perbedaan CPU, RAM, dan penyimpanan", "Contoh perangkat input dan output", "Dasar merawat perangkat komputer"],
        kelas: [7]
      },
      {
        id: "smp7-pasang-cpu-ram-pemula",
        youtubeId: "nR-0ysWKi0o",
        channel: "Putra Saktian",
        judul: "Cara Memasang Prosesor (CPU) dan RAM di Motherboard",
        tingkat: "SMP Praktik Dasar",
        warna: "hijau",
        deskripsi: "Demonstrasi visual pemasangan CPU ke soket motherboard dan keping RAM ke slot DIMM secara aman bagi pemula.",
        poin: ["Mencocokkan tanda segitiga CPU", "Menghindari sentuhan langsung pada pin", "Mengunci klip slot RAM sampai klik"],
        kelas: [7]
      },

      // --- SMP Kelas 8 ---
      {
        id: "smp8-hardware-sistem-komputer",
        youtubeId: "sk49OdEl6NA",
        channel: "Cakap Informatika",
        judul: "Perangkat Keras & Sistem Komputer — Informatika Kelas 8",
        tingkat: "SMP Kelas 8",
        warna: "biru",
        deskripsi: "Pendalaman sistem komputer kelas 8: hubungan perangkat keras, memori, sistem operasi, serta jenis komputer.",
        poin: ["Hubungan hardware, OS, dan driver", "Peran memori dalam kecepatan akses", "Karakteristik PC rakitan vs bermerek"],
        kelas: [8]
      },
      {
        id: "smp8-port-konektor-komputer",
        youtubeId: "d8PKnsltD2c",
        channel: "Gonam Tech",
        judul: "Mengenal Port & Kabel Monitor: VGA, DVI, HDMI, DisplayPort",
        tingkat: "SMP Kelas 8",
        warna: "ungu",
        deskripsi: "Bentuk fisik dan fungsi berbagai port konektor tampilan pada PC dan laptop agar tidak salah colok kabel.",
        poin: ["Ciri port VGA biru 15-pin analog", "Keunggulan HDMI & DisplayPort digital", "Tips memilih kabel sesuai port perangkat"],
        kelas: [8]
      },
      {
        id: "smp8-keselamatan-kerja-esd",
        youtubeId: "rpI0Aq0BW2c",
        channel: "Akiio Chandra",
        judul: "Keselamatan Kerja & Pencegahan Listrik Statis (ESD)",
        tingkat: "SMP Kelas 8",
        warna: "oranye",
        deskripsi: "Prosedur keselamatan kerja sebelum membuka casing PC, penggunaan gelang antistatis, dan pemilihan alat dasar.",
        poin: ["Bahaya muatan listrik statis (ESD)", "Cara kerja gelang antistatis", "Alat dasar aman untuk merakit PC"],
        kelas: [8]
      },

      // --- SMP Kelas 9 ---
      {
        id: "smp9-rakit-pc-dari-nol",
        youtubeId: "8xCpWzhxpFo",
        channel: "Sekolah Santa Patricia Kota Tangerang",
        judul: "Alur Lengkap Merakit Komputer PC dari Nol untuk Pemula",
        tingkat: "SMP Kelas 9",
        warna: "hijau",
        deskripsi: "Panduan langkah demi langkah merakit komputer dari persiapan komponen, pemasangan ke casing, hingga uji nyala.",
        poin: ["Cek kecocokan komponen sebelum rakit", "Urutan pemasangan komponen yang aman", "Pemasangan kabel daya & uji nyala"],
        kelas: [9]
      },
      {
        id: "smp9-bios-uefi-pemula",
        youtubeId: "dWvPQf53QWw",
        channel: "Telematika | Tutorial Teknologi & IT Praktis",
        judul: "Mengenal BIOS / UEFI dan Pengaturan Dasar Komputer",
        tingkat: "SMP Kelas 9",
        warna: "biru",
        deskripsi: "Cara masuk ke menu BIOS/UEFI setelah merakit PC, memeriksa deteksi CPU/RAM/SSD, serta mengatur urutan boot.",
        poin: ["Tombol pintas masuk BIOS/UEFI", "Cek komponen terdeteksi saat POST", "Mengatur urutan Boot Priority"],
        kelas: [9]
      },
      {
        id: "smp9-rakit-dan-instalasi-os",
        youtubeId: "ws3xWpkkNEg",
        channel: "Tech KW",
        judul: "Merakit PC Pemula Hingga Instalasi Sistem Operasi Windows",
        tingkat: "SMP Kelas 9",
        warna: "ungu",
        deskripsi: "Tahapan lanjutan setelah perakitan selesai: menyiapkan media instalasi hingga komputer siap dipakai.",
        poin: ["Verifikasi hardware sebelum instal OS", "Langkah instalasi sistem operasi", "Pengecekan dasar setelah masuk desktop"],
        kelas: [9]
      }
    ],

    sma: [
      // --- SMA/MA Kelas 10 ---
      {
        id: "sma10-arsitektur-von-neumann",
        youtubeId: "1fbW9lAhUPQ",
        channel: "I Teach Software Engineering",
        judul: "Arsitektur Komputer Von Neumann & Siklus Fetch–Decode–Execute",
        tingkat: "SMA Kelas 10",
        warna: "biru",
        deskripsi: "Memahami lima komponen model Von Neumann (ALU, CU, Memori, Input, Output) serta cara CPU menjalankan instruksi.",
        poin: ["Struktur ALU, Control Unit, & Register", "Tahapan siklus Fetch–Decode–Execute", "Konsep stored-program pada memori"],
        kelas: [10]
      },
      {
        id: "sma10-model-von-neumann-memori",
        youtubeId: "Ht3UKtRW0Wo",
        channel: "Pengajar Pedia",
        judul: "Model Komputer Von Neumann, Bus Data, & Hierarki Memori",
        tingkat: "SMA Kelas 10",
        warna: "ungu",
        deskripsi: "Penjelasan visual alur pertukaran data antara CPU, cache, RAM, dan penyimpanan sekunder melalui bus sistem.",
        poin: ["Hubungan Register, Cache L1/L2/L3, dan RAM", "Peran chipset dan bus motherboard", "Keterkaitan hardware dan sistem operasi"],
        kelas: [10]
      },
      {
        id: "sma10-pasta-termal-cooler",
        youtubeId: "cX58ZsbB9OU",
        channel: "TUTORIAL Jinan",
        judul: "Teknik Pemasangan Pasta Termal & Pendingin Prosesor",
        tingkat: "SMA Kelas 10",
        warna: "hijau",
        deskripsi: "Praktik aplikasi thermal paste yang tepat serta pemasangan kipas heatsink agar perpindahan panas CPU optimal.",
        poin: ["Takaran ideal pasta termal", "Pola pengencangan baut cooler menyilang", "Koneksi kabel ke header CPU_FAN"],
        kelas: [10]
      },

      // --- SMA/MA Kelas 11 ---
      {
        id: "sma11-hdd-ssd-sata-nvme",
        youtubeId: "f-QBzrhYHgM",
        channel: "isolljahaha",
        judul: "Perbandingan Penyimpanan: HDD vs SSD SATA vs M.2 NVMe",
        tingkat: "SMA Kelas 11",
        warna: "biru",
        deskripsi: "Membandingkan teknologi, faktor bentuk M.2, protokol SATA vs PCIe NVMe, serta dampak kecepatan baca/tulis pada kinerja sistem.",
        poin: ["Perbedaan piringan HDD dan flash SSD", "Bedanya protokol SATA vs jalur PCIe NVMe", "Memilih storage sesuai kebutuhan beban kerja"],
        kelas: [11]
      },
      {
        id: "sma11-m2-sata-vs-nvme",
        youtubeId: "xrvHvxMglMw",
        channel: "Hendrik Widarmawan",
        judul: "Membedakan SSD M.2 SATA dan M.2 NVMe Agar Tidak Salah Beli",
        tingkat: "SMA Kelas 11",
        warna: "ungu",
        deskripsi: "Ciri fisik takikan (key B+M vs key M) dan dukungan slot motherboard untuk memastikan kompatibilitas penyimpanan M.2.",
        poin: ["Identifikasi takikan konektor M.2", "Cek spesifikasi jalur slot motherboard", "Perbandingan bandwidth transfer data"],
        kelas: [11]
      },
      {
        id: "sma11-memilih-psu-80plus",
        youtubeId: "NZHAHr5SbCE",
        channel: "TechDung!",
        judul: "Cara Memilih Power Supply (PSU) 80 Plus & Kalkulasi Daya",
        tingkat: "SMA Kelas 11",
        warna: "oranye",
        deskripsi: "Panduan menghitung kebutuhan watt komponen, memahami sertifikasi efisiensi 80 Plus, serta fitur proteksi listrik PSU.",
        poin: ["Menghitung total konsumsi daya & headroom", "Arti sertifikasi efisiensi 80 Plus", "Pentingnya proteksi OVP, SCP, dan OPP"],
        kelas: [11]
      },

      // --- SMA/MA Kelas 12 ---
      {
        id: "sma12-analisis-bottleneck-pc",
        youtubeId: "ZQMtdfhQo7Y",
        channel: "Sinau PC",
        judul: "Analisis Bottleneck PC & Merancang Konfigurasi Seimbang",
        tingkat: "SMA Kelas 12",
        warna: "pink",
        deskripsi: "Memahami penyebab bottleneck antara CPU, GPU, dan RAM serta cara menyeimbangkan spesifikasi sesuai kebutuhan penggunaan.",
        poin: ["Identifikasi gejala CPU/GPU bottleneck", "Menyeimbangkan budget dan performa", "Tips evaluasi sebelum upgrade komponen"],
        kelas: [12]
      },
      {
        id: "sma12-xmp-expo-ram",
        youtubeId: "T98WYcMByxY",
        channel: "Gonam Tech",
        judul: "Mengenal Profil XMP / EXPO & Pengaturan Memori di UEFI",
        tingkat: "SMA Kelas 12",
        warna: "ungu",
        deskripsi: "Mengapa RAM berkecepatan tinggi perlu aktivasi profil XMP/EXPO di UEFI serta perbedaannya dengan overclock manual.",
        poin: ["Kecepatan standar JEDEC vs profil XMP", "Cara mengaktifkan XMP dengan aman", "Dampak dual-channel pada performa"],
        kelas: [12]
      },
      {
        id: "sma12-uefi-boot-secure-boot",
        youtubeId: "dWvPQf53QWw",
        channel: "Telematika | Tutorial Teknologi & IT Praktis",
        judul: "Pengaturan BIOS / UEFI, Urutan Boot, & Keamanan Sistem",
        tingkat: "SMA Kelas 12",
        warna: "biru",
        deskripsi: "Eksplorasi menu UEFI modern untuk manajemen perangkat boot, keamanan firmware (Secure Boot), dan diagnostik dasar.",
        poin: ["Navigasi menu konfigurasi UEFI", "Pengaturan urutan perangkat boot", "Konsep keamanan tingkat firmware"],
        kelas: [12]
      }
    ],

    smk: [
      // --- SMK (TKJ) Kelas 10 ---
      {
        id: "smk10-k3lh-esd-bengkel",
        youtubeId: "rpI0Aq0BW2c",
        channel: "Akiio Chandra",
        judul: "Standar K3LH & Pengendalian ESD Bengkel Perakitan TKJ",
        tingkat: "SMK Kelas 10",
        warna: "oranye",
        deskripsi: "Prosedur keselamatan dan kesehatan kerja (K3LH) bengkel komputer: APD, pencegahan listrik statis, dan penataan meja kerja.",
        poin: ["Penerapan K3LH sebelum praktik bengkel", "Penggunaan gelang & alas antistatis (ESD)", "Penanganan aman alat dan komponen"],
        kelas: [10]
      },
      {
        id: "smk10-perakitan-komputer-tkj",
        youtubeId: "MgxRiLe_7kY",
        channel: "Direktorat SMK - Kemdikdasmen",
        judul: "Merakit Komputer — Praktikum Teknik Komputer & Jaringan",
        tingkat: "SMK Kelas 10",
        warna: "biru",
        deskripsi: "Video pembelajaran resmi vokasi SMK jurusan TKJ tentang persiapan alat, pengenalan komponen, dan langkah perakitan dasar.",
        poin: ["Standar persiapan komponen bengkel TKJ", "Langkah sistematis perakitan PC", "Pemeriksaan akhir kelengkapan rakitan"],
        kelas: [10]
      },
      {
        id: "smk10-arsitektur-komputer-smk",
        youtubeId: "njrW_hM2CwE",
        channel: "liakuu education",
        judul: "Dasar Arsitektur & Organisasi Komputer (Von Neumann) — SMK X",
        tingkat: "SMK Kelas 10",
        warna: "ungu",
        deskripsi: "Materi dasar arsitektur dan organisasi komputer untuk kelas X SMK TKJ/TJKT sebagai fondasi memahami kerja hardware.",
        poin: ["Blok fungsional arsitektur Von Neumann", "Alur data antara CPU, memori, dan I/O", "Fondasi sebelum praktikum hardware"],
        kelas: [10]
      },

      // --- SMK (TKJ) Kelas 11 ---
      {
        id: "smk11-rakit-pc-lengkap-detail",
        youtubeId: "cLnJZH2w6hA",
        channel: "DKID Media",
        judul: "Perakitan PC Lengkap & Terperinci dari Awal Sampai Nyala",
        tingkat: "SMK Kelas 11",
        warna: "hijau",
        deskripsi: "Praktik merakit PC modern secara detail: pemasangan standoff, motherboard, SSD M.2, GPU diskrit, PSU, dan manajemen kabel.",
        poin: ["Pemasangan komponen inti di luar casing", "Routing kabel daya 24-pin, EPS 8-pin, & PCIe", "Penataan kabel untuk airflow optimal"],
        kelas: [11]
      },
      {
        id: "smk11-kabel-front-panel-header",
        youtubeId: "Y4yzBJ3rjHY",
        channel: "ghanigepe",
        judul: "Pemasangan Kabel Front Panel (PWR_SW, RESET, HDD/PWR LED)",
        tingkat: "SMK Kelas 11",
        warna: "pink",
        deskripsi: "Panduan membaca diagram pin header F_PANEL di motherboard dan polaritas (+/-) kabel tombol serta LED casing.",
        poin: ["Membaca legenda pin di PCB motherboard", "Memasang PWR_SW dan RESET_SW", "Memastikan polaritas (+) dan (-) LED benar"],
        kelas: [11]
      },
      {
        id: "smk11-uji-nyala-post-lengkap",
        youtubeId: "yx7n_MsHqF0",
        channel: "LKP Sembiring Official",
        judul: "Perakitan Komputer Hingga Pengujian Nyala (POST & BIOS)",
        tingkat: "SMK Kelas 11",
        warna: "biru",
        deskripsi: "Langkah pengujian pasca-perakitan: verifikasi putaran kipas, hasil POST, pengecekan BIOS, serta deteksi komponen.",
        poin: ["Checklist keamanan sebelum menyalakan daya", "Memahami hasil POST dan kode bunyi beep", "Verifikasi perangkat di menu BIOS"],
        kelas: [11]
      },
      {
        id: "smk11-instalasi-os-driver",
        youtubeId: "ws3xWpkkNEg",
        channel: "Tech KW",
        judul: "Instalasi Sistem Operasi Windows & Driver Pasca-Perakitan",
        tingkat: "SMK Kelas 11",
        warna: "ungu",
        deskripsi: "Proses lengkap menyiapkan PC hasil rakitan agar siap pakai, mulai dari booting installer Windows hingga pemasangan driver.",
        poin: ["Pengaturan bootable media di UEFI", "Partisi drive dan proses instalasi OS", "Instalasi driver chipset, LAN, dan GPU"],
        kelas: [11]
      },

      // --- SMK (TKJ) Kelas 12 ---
      {
        id: "smk12-troubleshooting-no-display",
        youtubeId: "AhKJimTd99o",
        channel: "Zantech Tutorial",
        judul: "Troubleshooting Lanjut: PC Nyala Tapi Tidak Tampil di Monitor",
        tingkat: "SMK Kelas 12",
        warna: "oranye",
        deskripsi: "Langkah diagnosis sistematis untuk kasus PC hidup namun layar gelap (no display): cek RAM, GPU, kabel, dan reset CMOS.",
        poin: ["Isolasi masalah kabel display dan monitor", "Pembersihan dan uji silang keping RAM", "Reset CMOS untuk memulihkan POST"],
        kelas: [12]
      },
      {
        id: "smk12-diagnosis-no-signal-ram",
        youtubeId: "56yoocBrO10",
        channel: "Sekilas IT",
        judul: "Analisis Masalah No Signal & Pemeriksaan Slot Hardware",
        tingkat: "SMK Kelas 12",
        warna: "biru",
        deskripsi: "Pendekatan teknisi dalam memeriksa indikator LED, slot memori, suplai daya PSU, dan koneksi kartu grafis saat terjadi gangguan.",
        poin: ["Cek tegangan & konektor daya utama", "Pemeriksaan slot RAM dan kartu grafis", "Verifikasi komponen satu per satu (minimal boot)"],
        kelas: [12]
      },
      {
        id: "smk12-perawatan-korektif-servis",
        youtubeId: "EnjtippNGUw",
        channel: "CHARISTA PNG",
        judul: "Perawatan Preventif & Korektif PC Hingga Normal Kembali",
        tingkat: "SMK Kelas 12",
        warna: "hijau",
        deskripsi: "Alur lengkap servis dan perawatan komputer bengkel: pembongkaran aman, pembersihan debu, pengecekan komponen, dan uji stabilitas.",
        poin: ["Pembersihan debu heatsink dan jalur airflow", "Pemeriksaan kondisi fisik kapasitor & kabel", "Pengujian stabilitas pasca-perbaikan"],
        kelas: [12]
      },
      {
        id: "smk12-upgrade-ssd-ram-pasta",
        youtubeId: "BcgBtkva5sE",
        channel: "XQOHARX09",
        judul: "Upgrade SSD, RAM, & Penggantian Thermal Paste Perangkat",
        tingkat: "SMK Kelas 12",
        warna: "pink",
        deskripsi: "Praktik upgrade perangkat penyimpanan ke SSD, penambahan kapasitas RAM, serta penggantian pasta termal lama yang mengering.",
        poin: ["Pembersihan sisa pasta termal kering", "Pemasangan modul RAM & SSD upgrade", "Peningkatan responsivitas dan suhu kerja"],
        kelas: [12]
      }
    ]
  };
})();
