// src/data/materi-sma.js
// Data Materi Pembelajaran Merakit PC untuk Tingkat SMA/SMK
// Bahasa berbobot teknis: spesifikasi socket/chipset, kompatibilitas DDR4/DDR5, kalkulasi daya PSU 80 Plus, BIOS/UEFI & troubleshooting.

window.MATERI = window.MATERI || {};

window.MATERI.sma = {
  // ALAT-ALAT YANG DIGUNAKAN
  alat: [
    {
      nama: "Obeng Presisi Magnetik PH1 & PH2",
      foto: "assets/images/alat_obeng_presisi.svg",
      fotoDasar: "sma-alat-1-obeng-presisi",
      deskripsi: "Obeng baja Vanadium dengan ujung magnetik terkalibrasi ukuran Phillips #1 (untuk sekrup M.2 NVMe yang rapuh dan kecil) dan Phillips #2 (untuk standoff motherboard, ekspansi PCIe, dan PSU bracket). Mencegah kerusakan alur kepala sekrup (stripping).",
      kelas: []
    },
    {
      nama: "Alas Kerja Antistatis (ESD Mat) & Grounding Cord",
      foto: "assets/images/alat_esd_mat.svg",
      fotoDasar: "sma-alat-2-esd-mat-grounding",
      deskripsi: "Matras kerja konduktif elektrostatis (ESD Safe) dengan resistansi 10^6 hingga 10^9 ohm, dilengkapi jepit buaya ke ground dinding atau sasis PC. Menjaga batas ambang pelepasan muatan statis di bawah 100 Volt untuk melindungi semikonduktor gerbang logika MOSFET dan chipset mikroskopis.",
      kelas: []
    },
    {
      nama: "Multimeter Digital (DMM) & PSU Tester",
      foto: "assets/images/alat_multimeter.svg",
      fotoDasar: "sma-alat-3-multimeter-psu-tester",
      deskripsi: "Alat pengujian tegangan rail catu daya DC (+12V, +5V, +3.3V, dan sinyal Power Good / PG ~100-500ms) sebelum komponen motherboard bernilai tinggi dialiri arus listrik, meminimalisir risiko lonjakan arus abnormal.",
      kelas: [11, 12] // Pendalaman SMK TKJ / Rekayasa Perangkat Keras
    },
    {
      nama: "Termal Paste Applicator & Isopropyl Alcohol 99% (IPA)",
      foto: "assets/images/alat_pembersih_pasta.svg",
      fotoDasar: "sma-alat-4-ipa-pasta-termal",
      deskripsi: "Cairan pembersih murni bebas air untuk de-greasing permukaan Integrated Heat Spreader (IHS) CPU dan baseplate heatsink pendingin, serta spatula perata pasta termal untuk konfigurasi penyebaran lapis tipis seragam.",
      kelas: []
    },
    {
      nama: "Pengatur Manajemen Kabel (Velcro Straps & Flush Cutter)",
      foto: "assets/images/alat_cable_management.svg",
      fotoDasar: "sma-alat-5-velcro-flush-cutter",
      deskripsi: "Strap velcro re-usable serta tang potong rata (flush cutter) untuk perapihan kabel di tray belakang casing. Menjamin jalur aerodinamika intake-exhaust casing tidak terhambat turbulensi kabel tebal.",
      kelas: []
    }
  ],

  // BAHAN-BAHAN YANG DIGUNAKAN
  bahan: [
    {
      nama: "Prosesor (CPU) Multi-Core Modern (Intel LGA / AMD AM5)",
      foto: "assets/images/bahan_cpu_modern.svg",
      fotoDasar: "sma-bahan-1-cpu-modern",
      deskripsi: "Unit pemroses berbasis mikroarsitektur x86-64 dengan interkoneksi kecepatan tinggi (PCIe 4.0/5.0 lanes & DMI/Infinity Fabric). Wajib memperhatikan jenis soket fisik: LGA (Land Grid Array - pin berada di soket motherboard) atau PGA (Pin Grid Array - pin berada di prosesor) serta Thermal Design Power (TDP) dalam memilih solusi pendinginan.",
      kelas: []
    },
    {
      nama: "Motherboard dengan Chipset & VRM Berkualitas",
      foto: "assets/images/bahan_motherboard_vrm.svg",
      fotoDasar: "sma-bahan-2-motherboard-vrm",
      deskripsi: "Papan induk multi-layer PCB dengan Voltage Regulator Module (VRM) berlapis heatsink untuk kestabilan pasokan vCore CPU. Dilengkapi slot PCIe x16 bersertifikasi PCIe Gen 4/5, interface M.2 NVMe berkecepatan 32Gbps-64Gbps, port USB-C, serta firmware UEFI berkemampuan penyesuaian kurva kipas dan overclock profil XMP/EXPO.",
      kelas: []
    },
    {
      nama: "RAM DDR4 / DDR5 Dual-Channel High Speed",
      foto: "assets/images/bahan_ram_ddr5.svg",
      fotoDasar: "sma-bahan-3-ram-ddr5-dual-channel",
      deskripsi: "Modul Synchronous DRAM modern dengan arsitektur sub-channel independen (pada DDR5) dan on-die ECC. Penggunaan konfigurasi multi-channel (slot 2 dan 4 pada motherboard 4-DIMM) melipatgandakan bandwidth memori teoritis dari 64-bit menjadi 128-bit untuk akselerasi throughput data.",
      kelas: []
    },
    {
      nama: "SSD NVMe M.2 PCIe 4.0 / PCIe 5.0",
      foto: "assets/images/bahan_ssd_nvme.svg",
      fotoDasar: "sma-bahan-4-ssd-nvme-m2",
      deskripsi: "Solid State Drive bertransmisi protokol Non-Volatile Memory Express langsung ke jalur PCIe bus, menghilangkan bottleneck lawas antarmuka SATA III (6 Gbps). Mampu membaca sekuensial hingga di atas 5.000 - 7.000 MB/s untuk waktu boot kilat dan loading asset komputasi berat.",
      kelas: []
    },
    {
      nama: "Kartu Grafis Diskrit (GPU Dedicated)",
      foto: "assets/images/bahan_gpu_dedicated.svg",
      fotoDasar: "sma-bahan-5-gpu-dedicated",
      deskripsi: "Unit pemroses grafis independen dengan memori VRAM GDDR6/GDDR6X khusus berkecepatan tinggi. Membutuhkan konektor daya tambahan (PCIe 8-Pin atau 12V-2x6 / 12VHPWR 16-Pin) serta perhitungan panjang clearance dimensi casing.",
      kelas: []
    },
    {
      nama: "Power Supply Bersertifikasi 80 Plus (Bronze/Gold/Platinum)",
      foto: "assets/images/bahan_psu_modular.svg",
      fotoDasar: "sma-bahan-6-psu-80plus",
      deskripsi: "Catu daya berarsitektur DC-to-DC dengan Active PFC (Power Factor Correction > 0.95) dan proteksi lengkap: OVP, UVP, OCP, OTP, dan SCP. Menjamin efisiensi energi minimal 80% hingga di atas 90% pada beban 20%, 50%, dan 100%, sehingga mengurangi disipasi panas terbuang.",
      kelas: []
    },
    {
      nama: "Sistem Pendingin CPU (AIO Liquid Cooler / Dual-Tower Air Cooler)",
      foto: "assets/images/bahan_aio_cooler.svg",
      fotoDasar: "sma-bahan-7-pendingin-aio",
      deskripsi: "Pendingin cairan loop tertutup (All-In-One Liquid) dengan radiator 240mm/360mm dan pompa berdensitas micro-fin tembaga, atau heatsink tower sirip aluminium dengan heatpipe tembaga sinter untuk meredam suhu CPU berbeban kerja tinggi.",
      kelas: [11, 12]
    }
  ],

  // LANGKAH-LANGKAH / TATA CARA MERAKIT
  langkah: [
    {
      judul: "Analisis Kompatibilitas Spesifikasi dan Perhitungan TDP Daya",
      isi: "Lakukan kalkulasi total konsumsi daya sistem (Total System Power). Jumlahkan TDP CPU, TGP GPU, kebutuhan periferal motherboard (sekitar 50W), RAM, dan kipas. Pilih PSU dengan margin daya ideal sebesar 25-30% di atas kalkulasi beban puncak (contoh: beban kalkulasi 450W -> gunakan PSU 650W bersertifikasi 80 Plus Gold). Pastikan socket CPU (contoh: AMD AM5 / Intel LGA1700) identik dengan chipset motherboard.",
      perhatian: "Jangan memilih PSU murah non-sertifikasi tanpa sirkuit proteksi tegangan (OVP/OCP/SCP) karena kegagalan ripple voltage dapat menghanguskan chip memori dan GPU.",
      foto: "assets/images/langkah_sma_1_kalkulasi.svg",
      fotoDasar: "sma-langkah-1-kalkulasi-daya-tdp",
      kelas: []
    },
    {
      judul: "Instalasi CPU & Pemasangan Pendingin M.2 di Luar Casing",
      isi: "Letakkan motherboard di atas kotak kemasannya (bukan di atas plastik antistatis kemasan luar karena sisi luar kantong antistatis bersifat konduktif). Pasang CPU dengan menyelaraskan orientasi Golden Triangle dan notch soket. Pasang SSD M.2 pada slot primer (terhubung langsung ke direct PCIe CPU lane) dan pasang pelat heatsink pendingin M.2 setelah melepas plastik pelindung thermal pad.",
      perhatian: "Penting: Selalu kelupas plastik bening pelindung pada thermal pad heatsink M.2 sebelum dipasang, jika tertinggal suhu SSD justru akan mengalami thermal throttling parah.",
      foto: "assets/images/langkah_sma_2_cpu_install.svg",
      fotoDasar: "sma-langkah-2-instalasi-cpu",
      kelas: []
    },
    {
      judul: "Penerapan Konfigurasi RAM Dual-Channel",
      isi: "Untuk motherboard berkonfigurasi 4 slot DIMM, pasang sepasang RAM di slot A2 dan B2 (biasanya slot kedua dan keempat dihitung dari soket CPU). Konfigurasi ini mengaktifkan topologi memory trace optimal (Daisy Chain) dan memaksimalkan stabilitas sinyal saat profil memori berkecepatan tinggi (XMP / DOCP / EXPO) diaktifkan di BIOS.",
      perhatian: "Memasang dua keping RAM di slot A1 dan A2 hanya akan menjalankan Single Channel 64-bit sehingga memangkas separuh potensi throughput memori CPU.",
      foto: "assets/images/langkah_sma_3_ram_dual.svg",
      fotoDasar: "sma-langkah-3-ram-dual-channel",
      kelas: []
    },
    {
      judul: "Aplikasi Pasta Termal & Mounting Bracket Pendingin",
      isi: "Terapkan pasta termal non-konduktif di atas IHS prosesor dengan pola biji kacang (pea-size dot) atau pola X tipis. Pasang mounting bracket pendingin CPU lalu kencangkan sekrup penekan secara diagonal bertahap (metode cross-pattern) agar tekanan baseplate heatsink menyebar rata di atas permukaan silikon core die prosesor.",
      perhatian: "Periksa baseplate heatsink atau waterblock AIO: Jangan sampai stiker plastik peringatan 'Warning: Remove before installation' tertinggal!",
      foto: "assets/images/langkah_sma_4_thermal_paste.svg",
      fotoDasar: "sma-langkah-4-pasta-termal-bracket",
      kelas: []
    },
    {
      judul: "Instalasi Motherboard, Manajemen Standoff, & Catu Daya Modular",
      isi: "Cek kecocokan standoff baut kuningan casing sesuai form factor papan (ATX, Micro-ATX, atau Mini-ITX). Lepas standoff berlebih yang tidak sesuai agar tidak terjadi hubung singkat pada jalur ground di balik PCB. Pasang unit catu daya (PSU) dan lakukan routing kabel kabel daya (EPS 8-Pin CPU, ATX 24-Pin, PCIe 8-Pin/12V-2x6) melalui lubang grommet karet sebelum motherboard dipasang rapat.",
      perhatian: "Standoff yang dipasang di posisi lubang kosong di belakang motherboard dapat menusuk jalur trace sirkuit mikro dan merusak sirkuit daya saat casing dibaut kencang.",
      foto: "assets/images/langkah_sma_5_standoff_psu.svg",
      fotoDasar: "sma-langkah-5-standoff-psu-modular",
      kelas: []
    },
    {
      judul: "Instalasi GPU & Pemasangan Header Panel Depan (Front Panel I/O)",
      isi: "Buka cover slot ekspansi PCIe belakang. Tancapkan kartu grafis pada slot primer PCIe x16 teratas hingga pengait soket mengunci sempurna. Pasang baut pengaman bracket di sasis. Pasang kabel Front Panel I/O (Power SW, Reset SW, Power LED, HDD LED) pada pin header motherboard dengan memperhatikan polaritas positif (+) dan negatif (-) terutama pada LED.",
      perhatian: "Gunakan kabel PCIe dedicated terpisah dari PSU untuk kartu grafis bertransmisi daya tinggi di atas 225W, jangan gunakan satu kabel pigtail daisy-chain tunggal.",
      foto: "assets/images/langkah_sma_6_gpu_frontpanel.svg",
      fotoDasar: "sma-langkah-6-gpu-front-panel",
      kelas: []
    },
    {
      judul: "Inisialisasi UEFI/BIOS, Konfigurasi XMP/EXPO, & Diagnostic Debugging",
      isi: "Nyalakan sistem untuk memicu proses POST (Power-On Self-Test). Amati 4 lampu indikator Diagnostic Debug LED di motherboard (CPU, DRAM, VGA, BOOT). Masuk ke firmware UEFI/BIOS dengan menekan tombol DEL atau F2. Aktifkan profil memori frekuensi tinggi (XMP / AMD EXPO), sesuaikan urutan Boot Priority media penyimpanan instalasi OS (UEFI GPT USB), dan atur kurva profil PWM kipas pendingin casing.",
      perhatian: "Jika indikator DRAM LED menyala merah statis, matikan daya dan lakukan uji coba pemasangan satu keping RAM pada slot A2 untuk verifikasi memori awal sebelum mengaktifkan profil overcloking.",
      foto: "assets/images/langkah_sma_7_uefi_bios.svg",
      fotoDasar: "sma-langkah-7-uefi-xmp-debug",
      kelas: [11, 12]
    }
  ]
};
