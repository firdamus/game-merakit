// BERKAS INI DIBUAT OTOMATIS dari dokumen "Materi dan Soal Perakitan PC".
// Boleh diedit manual (mis. memindah soal ke level lain atau memperbaiki kalimat).
// Pembagian level: PG no. 1-4 = EASY, 5-7 = NORMAL, 8-10 = HARD; Esai no. 1 = EASY, 2 = NORMAL, 3 = HARD.
// Soal berfoto (fotoDasar) baru tampil di kuis setelah fotonya tersedia di public/assets/images/materi/.

window.SOAL = window.SOAL || {};

// SMK memakai bank soal umum SMA/SMK sebagai dasar, lalu ditambah soal khusus SMK.
window.SOAL.smk = JSON.parse(JSON.stringify(window.SOAL.sma));

window.SOAL.smp.easy.pg.push(...[
  {
    "id": "smp7_buku_pg_1",
    "teks": "Urutan alur kerja komputer yang benar adalah ...",
    "foto": null,
    "pilihan": [
      "output – input – proses",
      "input – proses – output",
      "proses – input – output",
      "input – output – proses"
    ],
    "jawaban": 1,
    "penjelasan": "Data dimasukkan (input), diolah (proses), lalu hasilnya ditampilkan (output).",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp7_buku_pg_2",
    "teks": "Berikut ini yang termasuk perangkat input adalah ...",
    "foto": null,
    "pilihan": [
      "scanner",
      "monitor",
      "printer",
      "speaker"
    ],
    "jawaban": 0,
    "penjelasan": "Scanner memasukkan data (gambar/dokumen) ke komputer. Monitor, speaker, dan printer adalah output.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp7_buku_pg_3",
    "teks": "Perhatikan gambar modul memanjang yang dipasang pada slot motherboard. Komponen tersebut adalah ...",
    "foto": null,
    "pilihan": [
      "Kipas casing",
      "Hard disk",
      "RAM",
      "PSU"
    ],
    "jawaban": 2,
    "penjelasan": "Modul memanjang yang dipasang di slot khusus motherboard adalah RAM.",
    "kelas": [
      7
    ],
    "fotoDasar": "smp7-pg3-close-up-modul-ram",
    "fotoKet": "Foto close-up modul RAM terpasang pada slot motherboard"
  },
  {
    "id": "smp7_buku_pg_4",
    "teks": "CPU adalah singkatan dari ...",
    "foto": null,
    "pilihan": [
      "Control Printing Unit",
      "Computer Power Unit",
      "Central Program Utility",
      "Central Processing Unit"
    ],
    "jawaban": 3,
    "penjelasan": "CPU = Central Processing Unit, unit pemroses pusat.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp8_buku_pg_1",
    "teks": "Program kecil yang menjadi perantara antara sistem operasi dan perangkat keras disebut ...",
    "foto": null,
    "pilihan": [
      "driver",
      "kompiler",
      "browser",
      "antivirus"
    ],
    "jawaban": 0,
    "penjelasan": "Driver membuat sistem operasi mampu mengenali dan memakai perangkat.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_2",
    "teks": "Port berwarna biru berbentuk trapesium dengan 15 lubang pin pada gambar biasanya digunakan untuk menghubungkan ...",
    "foto": null,
    "pilihan": [
      "headset",
      "flashdisk",
      "monitor (VGA)",
      "kabel jaringan"
    ],
    "jawaban": 2,
    "penjelasan": "Port biru 15 pin adalah VGA untuk monitor.",
    "kelas": [
      8
    ],
    "fotoDasar": "smp8-pg2-port-vga-berwarna-biru",
    "fotoKet": "Foto port VGA berwarna biru (close-up)"
  },
  {
    "id": "smp8_buku_pg_3",
    "teks": "Urutan memori dari yang paling cepat ke paling lambat adalah ...",
    "foto": null,
    "pilihan": [
      "HDD – SSD – RAM",
      "RAM – SSD – HDD",
      "SSD – RAM – HDD",
      "HDD – RAM – SSD"
    ],
    "jawaban": 1,
    "penjelasan": "RAM paling cepat, kemudian SSD, lalu HDD.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_4",
    "teks": "Komputer rakitan adalah komputer yang ...",
    "foto": null,
    "pilihan": [
      "hanya bisa dipakai di kantor",
      "dijual lengkap dari pabrik tanpa bisa diubah",
      "tidak memerlukan sistem operasi",
      "komponennya dipilih dan dipasang sendiri"
    ],
    "jawaban": 3,
    "penjelasan": "Pada komputer rakitan, pengguna memilih dan memasang komponen sendiri.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp9_buku_pg_1",
    "teks": "Pada spesifikasi 'RAM 16 GB', angka 16 GB menunjukkan ...",
    "foto": null,
    "pilihan": [
      "ukuran layar",
      "kecepatan prosesor",
      "kapasitas hard disk",
      "kapasitas memori kerja"
    ],
    "jawaban": 3,
    "penjelasan": "GB pada RAM menunjukkan kapasitas memori kerja.",
    "kelas": [
      9
    ]
  },
  {
    "id": "smp9_buku_pg_2",
    "teks": "RAM DDR4 tidak dapat dipasang pada slot DDR5 karena ...",
    "foto": null,
    "pilihan": [
      "warnanya berbeda",
      "posisi takik dan standarnya berbeda",
      "harganya berbeda",
      "ukurannya selalu lebih besar"
    ],
    "jawaban": 1,
    "penjelasan": "Posisi takik dibuat berbeda agar tidak salah pasang; standar kelistrikannya pun berbeda.",
    "kelas": [
      9
    ]
  },
  {
    "id": "smp9_buku_pg_3",
    "teks": "Bagian motherboard yang ditunjuk panah pada gambar, tempat prosesor dipasang, disebut ...",
    "foto": null,
    "pilihan": [
      "header USB",
      "konektor SATA",
      "socket CPU",
      "slot PCIe"
    ],
    "jawaban": 2,
    "penjelasan": "Tempat memasang prosesor adalah socket CPU.",
    "kelas": [
      9
    ],
    "fotoDasar": "smp9-pg3-motherboard-panah-socket-cpu",
    "fotoKet": "Foto motherboard dengan panah ke socket CPU"
  },
  {
    "id": "smp9_buku_pg_4",
    "teks": "Ukuran motherboard yang paling kecil di antara pilihan berikut adalah ...",
    "foto": null,
    "pilihan": [
      "Mini-ITX",
      "ATX",
      "Micro-ATX",
      "E-ATX"
    ],
    "jawaban": 0,
    "penjelasan": "Mini-ITX berukuran 170 × 170 mm, paling kecil di antara pilihan.",
    "kelas": [
      9
    ]
  }
]);

window.SOAL.smp.easy.esai.push(...[
  {
    "id": "smp7_buku_esai_1",
    "teks": "Jelaskan perbedaan RAM dan penyimpanan (HDD/SSD) beserta analogi sederhananya!",
    "kunciIdeal": "RAM adalah memori kerja sementara yang menyimpan data/program yang sedang dipakai dan hilang saat komputer mati. Penyimpanan menyimpan data secara tetap. Analogi: RAM seperti meja belajar (tempat buku yang sedang dipakai), penyimpanan seperti lemari buku (tempat semua buku disimpan). Meja yang luas memudahkan kita bekerja dengan banyak buku.",
    "kataKunci": [
      [
        "sementara",
        "volatile",
        "hilang",
        "mati"
      ],
      [
        "tetap",
        "permanen",
        "hdd",
        "ssd",
        "lemari"
      ],
      [
        "ram",
        "memori kerja",
        "meja"
      ],
      [
        "dipakai",
        "aktif",
        "berjalan",
        "sedang"
      ]
    ],
    "kelas": [
      7
    ]
  },
  {
    "id": "smp8_buku_esai_1",
    "teks": "Jelaskan peran driver! Apa yang terjadi jika printer baru dihubungkan ke komputer tetapi drivernya belum terpasang?",
    "kunciIdeal": "Driver adalah perantara yang membuat sistem operasi dapat mengenali dan mengendalikan perangkat. Tanpa driver, printer mungkin tidak terdeteksi, tidak berfungsi, atau hanya berfungsi terbatas karena komputer tidak tahu cara 'berbicara' dengan printer tersebut.",
    "kataKunci": [
      [
        "perantara",
        "penghubung",
        "jembatan",
        "menghubungkan"
      ],
      [
        "sistem operasi",
        "os",
        "windows"
      ],
      [
        "mengenali",
        "dikenali",
        "terdeteksi",
        "mengendalikan",
        "berbicara",
        "berkomunikasi",
        "kenal"
      ],
      [
        "tidak",
        "belum",
        "gagal",
        "terbatas"
      ],
      [
        "printer",
        "perangkat"
      ]
    ],
    "kelas": [
      8
    ]
  },
  {
    "id": "smp9_buku_esai_1",
    "teks": "Urutkan dan jelaskan secara singkat langkah-langkah merakit komputer dari persiapan sampai pengujian!",
    "kunciIdeal": "Kunci urutan: 1) persiapan alat & area kerja; 2) pasang prosesor; 3) pasang pendingin; 4) pasang RAM; 5) pasang motherboard ke casing; 6) pasang penyimpanan & PSU; 7) sambungkan kabel daya dan panel depan; 8) periksa ulang & nyalakan untuk pengujian (POST). Skor: 1 poin tiap langkah benar dan berurutan.",
    "kataKunci": [
      [
        "persiapan",
        "alat",
        "area kerja",
        "siapkan"
      ],
      [
        "prosesor",
        "cpu"
      ],
      [
        "pendingin",
        "heatsink",
        "cooler",
        "kipas"
      ],
      [
        "ram",
        "memori"
      ],
      [
        "motherboard",
        "casing"
      ],
      [
        "psu",
        "penyimpanan",
        "ssd",
        "hdd"
      ],
      [
        "kabel",
        "panel depan",
        "daya"
      ],
      [
        "periksa",
        "uji",
        "nyalakan",
        "post",
        "tes"
      ]
    ],
    "kelas": [
      9
    ]
  }
]);

window.SOAL.smp.normal.pg.push(...[
  {
    "id": "smp7_buku_pg_5",
    "teks": "Data pada RAM akan hilang ketika komputer dimatikan karena RAM bersifat ...",
    "foto": null,
    "pilihan": [
      "hanya baca",
      "sementara (volatile)",
      "berputar",
      "permanen"
    ],
    "jawaban": 1,
    "penjelasan": "RAM adalah memori kerja yang sifatnya sementara.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp7_buku_pg_6",
    "teks": "Pada gambar terdapat dua perangkat penyimpanan: nomor 1 memiliki piringan berputar di dalamnya, nomor 2 berupa papan chip tanpa bagian berputar. Nomor 2 adalah ...",
    "foto": null,
    "pilihan": [
      "SSD",
      "HDD",
      "Disket",
      "Flashdisk"
    ],
    "jawaban": 0,
    "penjelasan": "SSD tidak memiliki bagian bergerak sehingga lebih cepat dan tahan guncangan.",
    "kelas": [
      7
    ],
    "fotoDasar": "smp7-pg6-hdd-terbuka-1-ssd",
    "fotoKet": "Foto HDD terbuka (nomor 1) dan SSD (nomor 2) berdampingan"
  },
  {
    "id": "smp7_buku_pg_7",
    "teks": "Satuan ukuran data yang paling besar di antara pilihan berikut adalah ...",
    "foto": null,
    "pilihan": [
      "GB",
      "KB",
      "MB",
      "TB"
    ],
    "jawaban": 3,
    "penjelasan": "Urutan: KB < MB < GB < TB.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp8_buku_pg_5",
    "teks": "Alat yang paling sering dipakai untuk membuka baut casing adalah ...",
    "foto": null,
    "pilihan": [
      "tang potong",
      "obeng plus",
      "gergaji",
      "palu"
    ],
    "jawaban": 1,
    "penjelasan": "Baut casing umumnya berkepala plus (Philips).",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_6",
    "teks": "Komputer tidak menyala dan tidak ada lampu sama sekali. Hal pertama yang dicek adalah ...",
    "foto": null,
    "pilihan": [
      "mengganti monitor",
      "menginstal ulang sistem operasi",
      "mengganti prosesor",
      "kabel daya dan stopkontak"
    ],
    "jawaban": 3,
    "penjelasan": "Mulai dari penyebab paling sederhana: pasokan listrik.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_7",
    "teks": "Perangkat berbentuk gelang dengan kabel berjepit pada gambar dipakai teknisi untuk ...",
    "foto": null,
    "pilihan": [
      "membuang listrik statis dari tubuh",
      "membersihkan debu",
      "mengukur suhu",
      "mengencangkan baut"
    ],
    "jawaban": 0,
    "penjelasan": "Gelang antistatik menyalurkan listrik statis ke ground agar komponen aman.",
    "kelas": [
      8
    ],
    "fotoDasar": "smp8-pg7-gelang-antistatik-kabel-penjepit",
    "fotoKet": "Foto gelang antistatik dengan kabel dan penjepit"
  },
  {
    "id": "smp9_buku_pg_5",
    "teks": "Sebelum mulai merakit komputer, langkah yang tepat adalah ...",
    "foto": null,
    "pilihan": [
      "menghidupkan PSU",
      "menginstal aplikasi",
      "langsung memasang prosesor",
      "menyiapkan alat, area kerja, dan menghindari listrik statis"
    ],
    "jawaban": 3,
    "penjelasan": "Persiapan alat dan pencegahan listrik statis dilakukan paling awal.",
    "kelas": [
      9
    ]
  },
  {
    "id": "smp9_buku_pg_6",
    "teks": "POST adalah ...",
    "foto": null,
    "pilihan": [
      "program antivirus",
      "pengujian otomatis perangkat keras saat komputer dinyalakan",
      "jenis kabel jaringan",
      "aplikasi pengolah kata"
    ],
    "jawaban": 1,
    "penjelasan": "POST = Power-On Self Test.",
    "kelas": [
      9
    ]
  },
  {
    "id": "smp9_buku_pg_7",
    "teks": "Fungsi utama BIOS/UEFI adalah ...",
    "foto": null,
    "pilihan": [
      "menjalankan pemeriksaan awal perangkat dan memulai proses boot",
      "menyimpan dokumen pengguna",
      "menjelajah internet",
      "mengedit foto"
    ],
    "jawaban": 0,
    "penjelasan": "BIOS/UEFI adalah firmware awal yang menyiapkan perangkat dan memulai boot.",
    "kelas": [
      9
    ]
  }
]);

window.SOAL.smp.normal.esai.push(...[
  {
    "id": "smp7_buku_esai_2",
    "teks": "Perhatikan gambar bagian dalam komputer. Sebutkan nama dan fungsi komponen bernomor 1–4!",
    "kunciIdeal": "Contoh kunci (sesuaikan dengan foto): 1 = CPU/prosesor, menjalankan instruksi dan menghitung; 2 = RAM, memori kerja sementara; 3 = Motherboard, penghubung semua komponen; 4 = PSU, memasok daya listrik. Skor: 1 poin nama + 1 poin fungsi untuk tiap komponen.",
    "kataKunci": [
      [
        "cpu",
        "prosesor",
        "processor"
      ],
      [
        "ram",
        "memori"
      ],
      [
        "motherboard",
        "papan induk",
        "mainboard"
      ],
      [
        "psu",
        "power supply",
        "catu daya"
      ],
      [
        "instruksi",
        "menghitung",
        "memproses",
        "otak"
      ],
      [
        "daya",
        "listrik",
        "tegangan",
        "menghubungkan",
        "penghubung",
        "sementara"
      ]
    ],
    "kelas": [
      7
    ],
    "fotoDasar": "smp7-esai2-bagian-dalam-pc-terbuka",
    "fotoKet": "Foto bagian dalam PC terbuka dengan 4 komponen diberi nomor 1–4 (CPU+pendingin, RAM, motherboard, PSU). Sesuaikan kunci jawaban dengan foto"
  },
  {
    "id": "smp8_buku_esai_2",
    "teks": "Bandingkan komputer rakitan dan komputer bermerek! Tuliskan minimal dua kelebihan masing-masing.",
    "kunciIdeal": "Rakitan: komponen bebas dipilih sesuai kebutuhan dan anggaran; mudah di-upgrade/diperbaiki. Bermerek: praktis, sudah teruji kompatibilitasnya; biasanya garansi menyeluruh dan layanan purna jual jelas. Terima jawaban lain yang masuk akal.",
    "kataKunci": [
      [
        "rakitan",
        "rakit"
      ],
      [
        "bermerek",
        "merek",
        "brand",
        "built up",
        "built-up"
      ],
      [
        "fleksibel",
        "bebas",
        "sesuai kebutuhan",
        "anggaran",
        "dipilih",
        "upgrade",
        "diganti"
      ],
      [
        "praktis",
        "garansi",
        "teruji",
        "kompatibel",
        "purna jual",
        "siap pakai"
      ]
    ],
    "kelas": [
      8
    ]
  },
  {
    "id": "smp9_buku_esai_2",
    "teks": "Perhatikan gambar slot RAM dan modul RAM yang memiliki takik. Mengapa modul RAM hanya bisa dipasang satu arah dan apa kaitannya dengan kompatibilitas komponen?",
    "kunciIdeal": "Takik dibuat agar modul tidak terbalik dan agar jenis RAM yang salah (misalnya DDR4 ke slot DDR5) tidak dapat dipasang. Ini contoh kompatibilitas: komponen harus sesuai standar slot/motherboard supaya terpasang benar dan tidak rusak.",
    "kataKunci": [
      [
        "takik",
        "lekuk",
        "celah",
        "alur"
      ],
      [
        "terbalik",
        "satu arah",
        "arah",
        "posisi",
        "salah pasang"
      ],
      [
        "ddr4",
        "ddr5",
        "jenis",
        "standar",
        "tipe"
      ],
      [
        "kompatibel",
        "kompatibilitas",
        "cocok",
        "sesuai"
      ],
      [
        "rusak",
        "tidak terpasang",
        "tidak bisa",
        "tidak dapat"
      ]
    ],
    "kelas": [
      9
    ],
    "fotoDasar": "smp9-esai2-close-up-slot-ram",
    "fotoKet": "Foto close-up slot RAM kosong dan modul RAM dengan takik terlihat jelas"
  }
]);

window.SOAL.smp.hard.pg.push(...[
  {
    "id": "smp7_buku_pg_8",
    "teks": "Komponen utama tempat CPU, RAM, dan komponen lain saling terhubung adalah ...",
    "foto": null,
    "pilihan": [
      "PSU",
      "Motherboard",
      "Casing",
      "Monitor"
    ],
    "jawaban": 1,
    "penjelasan": "Motherboard adalah papan sirkuit utama penghubung semua komponen.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp7_buku_pg_9",
    "teks": "Manusia yang mengoperasikan komputer disebut ...",
    "foto": null,
    "pilihan": [
      "brainware",
      "firmware",
      "hardware",
      "software"
    ],
    "jawaban": 0,
    "penjelasan": "Brainware adalah pengguna/operator sistem komputer.",
    "kelas": [
      7
    ]
  },
  {
    "id": "smp7_buku_pg_10",
    "teks": "Kabel pada gambar mengirim video dan audio digital dari komputer ke monitor/TV. Nama konektornya adalah ...",
    "foto": null,
    "pilihan": [
      "Jack audio",
      "USB",
      "HDMI",
      "RJ45"
    ],
    "jawaban": 2,
    "penjelasan": "HDMI mengirim gambar dan suara digital sekaligus.",
    "kelas": [
      7
    ],
    "fotoDasar": "smp7-pg10-kabel-colokan-hdmi-close",
    "fotoKet": "Foto kabel dan colokan HDMI (close-up konektor)"
  },
  {
    "id": "smp8_buku_pg_8",
    "teks": "Port yang dipakai untuk menyambungkan kabel jaringan LAN adalah ...",
    "foto": null,
    "pilihan": [
      "VGA",
      "RJ45",
      "USB",
      "HDMI"
    ],
    "jawaban": 1,
    "penjelasan": "RJ45 adalah port kabel jaringan Ethernet.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_9",
    "teks": "Berikut ini yang BUKAN sistem operasi adalah ...",
    "foto": null,
    "pilihan": [
      "Microsoft Word",
      "Windows",
      "Linux",
      "Android"
    ],
    "jawaban": 0,
    "penjelasan": "Microsoft Word adalah aplikasi pengolah kata.",
    "kelas": [
      8
    ]
  },
  {
    "id": "smp8_buku_pg_10",
    "teks": "Port pada gambar dapat mengirim gambar dan suara digital sekaligus. Port tersebut adalah ...",
    "foto": null,
    "pilihan": [
      "VGA",
      "RJ45",
      "HDMI",
      "Jack audio 3,5 mm"
    ],
    "jawaban": 2,
    "penjelasan": "HDMI membawa video dan audio digital dalam satu kabel.",
    "kelas": [
      8
    ],
    "fotoDasar": "smp8-pg10-port-hdmi-laptop-monitor",
    "fotoKet": "Foto port HDMI pada laptop/monitor (close-up)"
  },
  {
    "id": "smp9_buku_pg_8",
    "teks": "Kabel dari PSU dengan 24 pin pada gambar dipasang ke motherboard untuk ...",
    "foto": null,
    "pilihan": [
      "menyambung ke monitor",
      "mengisi daya ponsel",
      "daya utama motherboard",
      "menyambung ke internet"
    ],
    "jawaban": 2,
    "penjelasan": "Konektor 24-pin ATX adalah daya utama motherboard.",
    "kelas": [
      9
    ],
    "fotoDasar": "smp9-pg8-kabel-psu-24-pin",
    "fotoKet": "Foto kabel PSU 24-pin dan konektornya di motherboard"
  },
  {
    "id": "smp9_buku_pg_9",
    "teks": "Flashdisk berisi installer sistem operasi yang dapat dipakai untuk memulai komputer disebut flashdisk ...",
    "foto": null,
    "pilihan": [
      "hanya-baca",
      "bootable",
      "terenkripsi",
      "bekas"
    ],
    "jawaban": 1,
    "penjelasan": "Flashdisk bootable dapat dipakai untuk boot dan menginstal OS.",
    "kelas": [
      9
    ]
  },
  {
    "id": "smp9_buku_pg_10",
    "teks": "Cara terbaik menangani komputer bekas yang sudah rusak parah adalah ...",
    "foto": null,
    "pilihan": [
      "menyerahkannya ke tempat daur ulang e-waste",
      "membuangnya ke sungai",
      "membakarnya",
      "menimbunnya di kebun"
    ],
    "jawaban": 0,
    "penjelasan": "E-waste mengandung bahan berbahaya sehingga harus didaur ulang secara benar.",
    "kelas": [
      9
    ]
  }
]);

window.SOAL.smp.hard.esai.push(...[
  {
    "id": "smp7_buku_esai_3",
    "teks": "Sebutkan tiga cara merawat komputer di rumah atau di sekolah beserta alasannya!",
    "kunciIdeal": "Contoh: (1) tidak makan/minum di dekat komputer, agar cairan/remah tidak merusak perangkat; (2) membersihkan debu berkala, agar tidak panas berlebih; (3) mematikan komputer dengan Shut Down, agar sistem dan data tidak rusak; (4) memakai listrik stabil/stabilizer, agar komponen tidak rusak oleh lonjakan listrik. Terima jawaban lain yang masuk akal.",
    "kataKunci": [
      [
        "makan",
        "minum",
        "cairan"
      ],
      [
        "debu",
        "bersih"
      ],
      [
        "shut down",
        "shutdown",
        "mematikan"
      ],
      [
        "listrik",
        "stabilizer",
        "stabil",
        "lonjakan"
      ],
      [
        "ventilasi",
        "udara",
        "panas",
        "suhu"
      ]
    ],
    "kelas": [
      7
    ]
  },
  {
    "id": "smp8_buku_esai_3",
    "teks": "Perhatikan gambar bagian belakang komputer. Sebutkan nama port bernomor 1–4 dan perangkat yang cocok dihubungkan ke masing-masing port!",
    "kunciIdeal": "Contoh kunci (sesuaikan foto): 1 = USB (flashdisk, mouse); 2 = HDMI (monitor/TV); 3 = RJ45/LAN (kabel jaringan); 4 = jack audio (speaker/headset). Skor 1 poin nama + 1 poin perangkat per nomor.",
    "kataKunci": [
      [
        "usb"
      ],
      [
        "hdmi"
      ],
      [
        "rj45",
        "lan",
        "jaringan",
        "ethernet"
      ],
      [
        "audio",
        "jack",
        "headset",
        "speaker"
      ],
      [
        "flashdisk",
        "mouse",
        "keyboard"
      ],
      [
        "monitor",
        "tv",
        "layar"
      ]
    ],
    "kelas": [
      8
    ],
    "fotoDasar": "smp8-esai3-bagian-belakang-pc-laptop",
    "fotoKet": "Foto bagian belakang PC/laptop dengan 4 port diberi nomor 1–4 (USB, HDMI, RJ45, jack audio). Sesuaikan kunci dengan foto"
  },
  {
    "id": "smp9_buku_esai_3",
    "teks": "Rancanglah spesifikasi komputer untuk belajar dan mengerjakan tugas sekolah (mengetik, internet, presentasi). Tuliskan prosesor, RAM, penyimpanan, dan alasan pemilihannya!",
    "kunciIdeal": "Contoh jawaban: prosesor 4–6 core entry/mid-range (cukup untuk tugas ringan), RAM 8–16 GB (lancar membuka beberapa aplikasi), SSD 256–512 GB (cepat dan cukup), VGA onboard (tidak perlu kartu grafis khusus). Nilai kesesuaian pilihan dengan kebutuhan dan alasan yang logis.",
    "kataKunci": [
      [
        "prosesor",
        "cpu",
        "core",
        "i3",
        "i5",
        "ryzen"
      ],
      [
        "ram",
        "8 gb",
        "16 gb",
        "8gb",
        "16gb"
      ],
      [
        "ssd",
        "penyimpanan",
        "256",
        "512"
      ],
      [
        "vga",
        "onboard",
        "grafis",
        "terintegrasi"
      ],
      [
        "karena",
        "agar",
        "cukup",
        "supaya",
        "untuk",
        "alasan"
      ]
    ],
    "kelas": [
      9
    ]
  }
]);

window.SOAL.sma.easy.pg.push(...[
  {
    "id": "sma10_buku_pg_1",
    "teks": "Bagian CPU yang melakukan operasi aritmetika dan logika adalah ...",
    "foto": null,
    "pilihan": [
      "Control Unit",
      "Bus",
      "Cache",
      "ALU"
    ],
    "jawaban": 3,
    "penjelasan": "ALU = Arithmetic Logic Unit.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_2",
    "teks": "Satuan yang dipakai untuk menyatakan kecepatan clock prosesor adalah ...",
    "foto": null,
    "pilihan": [
      "Watt",
      "GHz",
      "dpi",
      "GB"
    ],
    "jawaban": 1,
    "penjelasan": "Clock speed diukur dalam Hertz (umumnya GHz).",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_3",
    "teks": "Jenis memori yang paling cepat aksesnya adalah ...",
    "foto": null,
    "pilihan": [
      "register",
      "HDD",
      "RAM",
      "SSD"
    ],
    "jawaban": 0,
    "penjelasan": "Register berada di dalam CPU dan paling cepat.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_4",
    "teks": "Pada diagram Von Neumann, komponen bertanda 'X' menghubungkan CPU, memori, dan perangkat I/O. Komponen tersebut adalah ...",
    "foto": null,
    "pilihan": [
      "cache",
      "bus",
      "register",
      "ALU"
    ],
    "jawaban": 1,
    "penjelasan": "Bus adalah jalur penghubung data/alamat/kendali antarkomponen.",
    "kelas": [
      10
    ],
    "fotoDasar": "sma10-pg4-diagram-von-neumann-satu",
    "fotoKet": "Diagram Von Neumann dengan satu komponen (jalur penghubung) ditandai huruf X"
  },
  {
    "id": "sma11_buku_pg_1",
    "teks": "Keunggulan utama SSD NVMe dibandingkan SATA SSD adalah ...",
    "foto": null,
    "pilihan": [
      "terhubung lewat jalur PCIe sehingga lebih cepat",
      "harganya selalu lebih murah",
      "tidak memerlukan motherboard",
      "memakai piringan berputar"
    ],
    "jawaban": 0,
    "penjelasan": "NVMe memakai PCIe sehingga kecepatan transfernya jauh lebih tinggi.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma11_buku_pg_2",
    "teks": "Perangkat penyimpanan berbentuk papan kecil memanjang yang dipasang langsung pada slot di motherboard (tanpa kabel data) pada gambar adalah ...",
    "foto": null,
    "pilihan": [
      "disket",
      "HDD 3,5 inci",
      "SSD M.2 (NVMe)",
      "kartu SD"
    ],
    "jawaban": 2,
    "penjelasan": "SSD M.2 dipasang langsung ke slot M.2 motherboard.",
    "kelas": [
      11
    ],
    "fotoDasar": "sma11-pg2-ssd-m-2-terpasang",
    "fotoKet": "Foto SSD M.2 terpasang di slot M.2 motherboard"
  },
  {
    "id": "sma11_buku_pg_3",
    "teks": "VRAM adalah ...",
    "foto": null,
    "pilihan": [
      "memori pada printer",
      "penyimpanan di dalam flashdisk",
      "memori utama prosesor",
      "memori khusus pada kartu grafis"
    ],
    "jawaban": 3,
    "penjelasan": "VRAM digunakan GPU untuk menyimpan data grafis.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma11_buku_pg_4",
    "teks": "GPU terintegrasi (integrated) memiliki ciri ...",
    "foto": null,
    "pilihan": [
      "memiliki VRAM sendiri berkapasitas besar",
      "menyatu dengan prosesor dan memakai RAM sistem",
      "hanya ada di server",
      "tidak bisa menampilkan gambar"
    ],
    "jawaban": 1,
    "penjelasan": "GPU terintegrasi berbagi RAM sistem dengan prosesor.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma12_buku_pg_1",
    "teks": "Bottleneck pada sistem komputer adalah ...",
    "foto": null,
    "pilihan": [
      "komponen yang membatasi kinerja keseluruhan",
      "kabel yang terlalu panjang",
      "casing yang berat",
      "komponen paling mahal"
    ],
    "jawaban": 0,
    "penjelasan": "Bottleneck adalah titik pembatas kinerja sistem.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_2",
    "teks": "Keunggulan UEFI dibanding BIOS lama adalah ...",
    "foto": null,
    "pilihan": [
      "tidak dapat diatur",
      "tidak memerlukan motherboard",
      "hanya bisa dipakai di laptop",
      "mendukung disk GPT di atas 2 TB dan Secure Boot"
    ],
    "jawaban": 3,
    "penjelasan": "UEFI mendukung GPT, boot lebih cepat, dan Secure Boot.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_3",
    "teks": "Secure Boot berfungsi untuk ...",
    "foto": null,
    "pilihan": [
      "mencegah kode tidak tepercaya berjalan saat proses boot",
      "mendinginkan prosesor",
      "menambah kapasitas RAM",
      "mempercepat internet"
    ],
    "jawaban": 0,
    "penjelasan": "Secure Boot hanya mengizinkan bootloader yang terpercaya.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_4",
    "teks": "Pada tampilan layar UEFI, menu 'Boot Priority' dipakai untuk ...",
    "foto": null,
    "pilihan": [
      "mengubah wallpaper",
      "mengatur volume speaker",
      "mengatur urutan perangkat yang dicari saat boot",
      "menghapus semua data"
    ],
    "jawaban": 2,
    "penjelasan": "Boot Priority menentukan urutan perangkat boot (SSD, flashdisk, dll.).",
    "kelas": [
      12
    ],
    "fotoDasar": "sma12-pg4-tangkapan-layar-menu-boot",
    "fotoKet": "Foto/tangkapan layar menu Boot Priority pada UEFI"
  }
]);

window.SOAL.sma.easy.esai.push(...[
  {
    "id": "sma10_buku_esai_1",
    "teks": "Jelaskan siklus fetch–decode–execute dan sebutkan komponen CPU yang berperan pada tiap tahap!",
    "kunciIdeal": "Fetch: CPU mengambil instruksi dari memori (alamat ditunjuk program counter). Decode: unit kendali menerjemahkan instruksi menjadi sinyal kendali. Execute: operasi dilaksanakan, misalnya perhitungan oleh ALU, hasil disimpan di register/memori. Siklus ini berulang untuk setiap instruksi.",
    "kataKunci": [
      [
        "fetch",
        "mengambil"
      ],
      [
        "decode",
        "menerjemahkan",
        "menafsirkan",
        "mengartikan"
      ],
      [
        "execute",
        "melaksanakan",
        "menjalankan",
        "eksekusi"
      ],
      [
        "unit kendali",
        "control unit",
        "cu"
      ],
      [
        "alu",
        "aritmetika",
        "logika"
      ],
      [
        "register",
        "program counter",
        "memori"
      ]
    ],
    "kelas": [
      10
    ]
  },
  {
    "id": "sma11_buku_esai_1",
    "teks": "Bandingkan HDD, SATA SSD, dan SSD NVMe dari sisi kecepatan, harga per kapasitas, dan penggunaan yang cocok!",
    "kunciIdeal": "HDD: paling lambat, murah per GB, cocok untuk arsip/cadangan berkapasitas besar. SATA SSD: jauh lebih cepat, harga menengah, cocok sebagai disk sistem umum. NVMe: tercepat (lewat PCIe), harga lebih tinggi, cocok untuk pekerjaan berat (video, kompilasi, permainan). Skor 1 poin per sisi pada tiap jenis.",
    "kataKunci": [
      [
        "hdd"
      ],
      [
        "sata"
      ],
      [
        "nvme"
      ],
      [
        "lambat",
        "paling lambat"
      ],
      [
        "cepat",
        "tercepat",
        "pcie"
      ],
      [
        "murah",
        "harga",
        "mahal"
      ],
      [
        "arsip",
        "cadangan",
        "sistem",
        "video",
        "game",
        "permainan"
      ]
    ],
    "kelas": [
      11
    ]
  },
  {
    "id": "sma12_buku_esai_1",
    "teks": "Sebuah komputer lama (RAM 4 GB, HDD) terasa sangat lambat. Analisis penyebabnya dan susun urutan upgrade yang paling efektif dengan anggaran terbatas!",
    "kunciIdeal": "Penyebab: RAM kecil membuat sistem sering memakai disk, dan HDD lambat. Urutan upgrade: (1) ganti HDD dengan SSD (dampak paling besar), (2) tambah RAM menjadi 8–16 GB jika slot dan tipe didukung, (3) bila perlu bersihkan debu/ganti thermal paste. Periksa kompatibilitas sebelum membeli. Nilai analisis dan urutan yang logis.",
    "kataKunci": [
      [
        "ram",
        "4 gb"
      ],
      [
        "hdd",
        "lambat"
      ],
      [
        "ssd"
      ],
      [
        "upgrade",
        "tingkatkan",
        "ganti",
        "tambah"
      ],
      [
        "kompatibel",
        "kompatibilitas",
        "slot",
        "cocok"
      ],
      [
        "debu",
        "thermal",
        "paste"
      ]
    ],
    "kelas": [
      12
    ]
  }
]);

window.SOAL.sma.normal.pg.push(...[
  {
    "id": "sma10_buku_pg_5",
    "teks": "Fungsi utama memori cache adalah ...",
    "foto": null,
    "pilihan": [
      "menampilkan gambar ke monitor",
      "menyimpan arsip permanen",
      "mengubah listrik AC menjadi DC",
      "mempercepat akses dengan menyimpan data/instruksi yang sering dipakai"
    ],
    "jawaban": 3,
    "penjelasan": "Cache mengurangi waktu tunggu CPU terhadap RAM.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_6",
    "teks": "Peran chipset pada motherboard adalah ...",
    "foto": null,
    "pilihan": [
      "memberi daya pada komponen",
      "menyimpan sistem operasi",
      "mengatur komunikasi antarkomponen",
      "mendinginkan prosesor"
    ],
    "jawaban": 2,
    "penjelasan": "Chipset mengoordinasikan aliran data antar CPU, memori, dan perangkat lain.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_7",
    "teks": "Slot panjang yang ditunjuk panah pada motherboard biasanya digunakan untuk memasang ...",
    "foto": null,
    "pilihan": [
      "kartu grafis (PCIe x16)",
      "baterai CMOS",
      "RAM",
      "kipas casing"
    ],
    "jawaban": 0,
    "penjelasan": "Slot PCIe x16 umum dipakai untuk kartu grafis.",
    "kelas": [
      10
    ],
    "fotoDasar": "sma10-pg7-motherboard-panah-slot-pcie",
    "fotoKet": "Foto motherboard dengan panah ke slot PCIe x16 terpanjang"
  },
  {
    "id": "sma11_buku_pg_5",
    "teks": "TDP pada prosesor menunjukkan ...",
    "foto": null,
    "pilihan": [
      "kapasitas cache",
      "harga prosesor",
      "jumlah core",
      "perkiraan panas maksimum yang harus dibuang pendingin"
    ],
    "jawaban": 3,
    "penjelasan": "TDP = Thermal Design Power.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma11_buku_pg_6",
    "teks": "Sertifikasi 80 PLUS pada PSU menunjukkan ...",
    "foto": null,
    "pilihan": [
      "tingkat efisiensi pengubahan daya",
      "ukuran casing",
      "jumlah kabel",
      "usia PSU"
    ],
    "jawaban": 0,
    "penjelasan": "80 PLUS adalah standar efisiensi konversi daya.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma11_buku_pg_7",
    "teks": "Untuk penyuntingan video, komponen yang paling diprioritaskan adalah ...",
    "foto": null,
    "pilihan": [
      "keyboard berlampu",
      "mouse tambahan",
      "prosesor multi-core, RAM besar, dan SSD cepat",
      "speaker besar"
    ],
    "jawaban": 2,
    "penjelasan": "Penyuntingan video berat pada CPU/GPU, memori, dan kecepatan baca-tulis.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma12_buku_pg_5",
    "teks": "Langkah pertama pemecahan masalah komputer yang tepat adalah ...",
    "foto": null,
    "pilihan": [
      "membeli komputer baru",
      "menginstal ulang OS tanpa analisis",
      "mengidentifikasi gejala dan mengumpulkan informasi",
      "langsung mengganti komponen"
    ],
    "jawaban": 2,
    "penjelasan": "Pemecahan masalah dimulai dari memahami gejala dan fakta.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_6",
    "teks": "Mesin virtual (VM) adalah ...",
    "foto": null,
    "pilihan": [
      "kabel khusus jaringan",
      "komputer perangkat lunak yang berjalan di atas perangkat keras fisik",
      "komponen pendingin",
      "jenis memori cache"
    ],
    "jawaban": 1,
    "penjelasan": "VM dijalankan oleh hypervisor pada hardware fisik.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_7",
    "teks": "TPM pada komputer berfungsi sebagai ...",
    "foto": null,
    "pilihan": [
      "chip penyimpan kunci kriptografi dengan aman",
      "pengisi daya baterai",
      "penguat sinyal Wi-Fi",
      "kipas tambahan"
    ],
    "jawaban": 0,
    "penjelasan": "TPM = Trusted Platform Module.",
    "kelas": [
      12
    ]
  }
]);

window.SOAL.sma.normal.esai.push(...[
  {
    "id": "sma10_buku_esai_2",
    "teks": "Mengapa komputer memerlukan hierarki memori (register, cache, RAM, penyimpanan) dan tidak memakai satu jenis memori saja?",
    "kunciIdeal": "Memori yang cepat harganya mahal dan kapasitasnya kecil, sedangkan yang berkapasitas besar lebih lambat dan murah. Hierarki memadukan keduanya: data yang sering dipakai disimpan di memori cepat, data lain di memori besar, sehingga kinerja tinggi dengan biaya wajar.",
    "kataKunci": [
      [
        "cepat"
      ],
      [
        "mahal"
      ],
      [
        "murah"
      ],
      [
        "kapasitas",
        "besar",
        "kecil"
      ],
      [
        "biaya",
        "harga",
        "kinerja",
        "performa",
        "efisien",
        "seimbang"
      ]
    ],
    "kelas": [
      10
    ]
  },
  {
    "id": "sma11_buku_esai_2",
    "teks": "Anda diminta merakit komputer untuk desain grafis dengan anggaran terbatas. Tentukan komponen yang diprioritaskan dan alasannya, serta komponen yang bisa dihemat!",
    "kunciIdeal": "Prioritas: prosesor multi-core dan RAM besar (16–32 GB), SSD, GPU yang memadai, serta monitor akurat warna. Hemat: casing sederhana, PSU secukupnya tetapi berkualitas, penyimpanan sekunder HDD. Nilai kelogisan alasan dan kesesuaian dengan kebutuhan.",
    "kataKunci": [
      [
        "prosesor",
        "cpu",
        "core"
      ],
      [
        "ram",
        "16",
        "32"
      ],
      [
        "ssd"
      ],
      [
        "gpu",
        "vga",
        "kartu grafis"
      ],
      [
        "monitor",
        "warna"
      ],
      [
        "hemat",
        "casing",
        "sederhana",
        "hdd"
      ]
    ],
    "kelas": [
      11
    ]
  },
  {
    "id": "sma12_buku_esai_2",
    "teks": "Sebuah komputer restart sendiri secara acak. Jelaskan langkah pemecahan masalah secara sistematis dari awal sampai dokumentasi!",
    "kunciIdeal": "Contoh: identifikasi gejala (kapan terjadi, beban apa); duga penyebab (panas berlebih, PSU lemah, RAM/driver bermasalah); uji dari termudah (cek suhu, bersihkan debu, uji RAM, periksa log, coba PSU lain); perbaiki; verifikasi dengan pengujian beban; dokumentasikan hasil. Nilai urutan dan alasan.",
    "kataKunci": [
      [
        "gejala",
        "identifikasi",
        "kapan"
      ],
      [
        "dugaan",
        "penyebab",
        "panas",
        "psu",
        "ram",
        "driver"
      ],
      [
        "uji",
        "cek",
        "periksa",
        "tes"
      ],
      [
        "perbaiki",
        "perbaikan",
        "ganti"
      ],
      [
        "verifikasi",
        "pengujian",
        "beban",
        "stress"
      ],
      [
        "dokumentasi",
        "catat",
        "dokumentasikan",
        "laporan"
      ]
    ],
    "kelas": [
      12
    ]
  }
]);

window.SOAL.sma.hard.pg.push(...[
  {
    "id": "sma10_buku_pg_8",
    "teks": "Keuntungan prosesor multi-core adalah ...",
    "foto": null,
    "pilihan": [
      "harga pasti lebih murah",
      "dapat mengerjakan beberapa tugas secara paralel",
      "listrik tidak diperlukan",
      "memori otomatis bertambah"
    ],
    "jawaban": 1,
    "penjelasan": "Beberapa core dapat memproses tugas yang berbeda bersamaan.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_9",
    "teks": "Tugas utama sistem operasi terhadap perangkat keras adalah ...",
    "foto": null,
    "pilihan": [
      "mengecas baterai",
      "membuat casing",
      "mengelola sumber daya seperti CPU, memori, dan I/O",
      "mengganti kabel"
    ],
    "jawaban": 2,
    "penjelasan": "OS bertindak sebagai manajer sumber daya komputer.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma10_buku_pg_10",
    "teks": "Ciri konsep stored-program pada model Von Neumann adalah ...",
    "foto": null,
    "pilihan": [
      "program dan data disimpan di memori yang sama",
      "program hanya ada di hard disk",
      "data tidak boleh disimpan",
      "program dijalankan tanpa CPU"
    ],
    "jawaban": 0,
    "penjelasan": "Instruksi dan data berbagi memori yang sama.",
    "kelas": [
      10
    ]
  },
  {
    "id": "sma11_buku_pg_8",
    "teks": "Pada gambar casing dengan panah aliran udara, kipas bagian depan umumnya berfungsi untuk ...",
    "foto": null,
    "pilihan": [
      "menyimpan data",
      "memasukkan udara dingin",
      "mengeluarkan udara panas",
      "mendinginkan layar"
    ],
    "jawaban": 1,
    "penjelasan": "Pola umum: depan memasukkan udara, belakang/atas mengeluarkan.",
    "kelas": [
      11
    ],
    "fotoDasar": "sma11-pg8-diagram-casing-panah-airflow",
    "fotoKet": "Diagram casing dengan panah airflow; kipas depan dan kipas belakang ditandai"
  },
  {
    "id": "sma11_buku_pg_9",
    "teks": "Total kebutuhan daya komponen sekitar 350 W. PSU yang paling tepat dipilih adalah ...",
    "foto": null,
    "pilihan": [
      "200 W",
      "550 W",
      "300 W",
      "350 W"
    ],
    "jawaban": 1,
    "penjelasan": "PSU perlu ruang cadangan sekitar 30–50%, sehingga ±550 W paling sesuai.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma11_buku_pg_10",
    "teks": "Fungsi kartu jaringan (NIC) adalah ...",
    "foto": null,
    "pilihan": [
      "menghubungkan komputer ke jaringan",
      "memasok daya",
      "menyimpan data pengguna",
      "mendinginkan prosesor"
    ],
    "jawaban": 0,
    "penjelasan": "NIC = Network Interface Card.",
    "kelas": [
      11
    ]
  },
  {
    "id": "sma12_buku_pg_8",
    "teks": "Aturan cadangan 3-2-1 berarti ...",
    "foto": null,
    "pilihan": [
      "3 password, 2 akun, 1 email",
      "3 salinan data, 2 jenis media, 1 salinan di lokasi lain",
      "3 hari, 2 jam, 1 menit",
      "3 komputer, 2 monitor, 1 printer"
    ],
    "jawaban": 1,
    "penjelasan": "Aturan 3-2-1 adalah praktik cadangan yang umum.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_9",
    "teks": "Thermal throttling adalah ...",
    "foto": null,
    "pilihan": [
      "peningkatan kecepatan saat dingin",
      "pemutusan jaringan",
      "penambahan RAM otomatis",
      "penurunan otomatis kecepatan komponen saat terlalu panas"
    ],
    "jawaban": 3,
    "penjelasan": "Komponen menurunkan kecepatan agar suhu tidak melewati batas aman.",
    "kelas": [
      12
    ]
  },
  {
    "id": "sma12_buku_pg_10",
    "teks": "Cara paling efektif mengurangi limbah elektronik dari komputer lama adalah ...",
    "foto": null,
    "pilihan": [
      "menyimpannya selamanya",
      "meng-upgrade komponen dan mendaur ulang yang tidak terpakai",
      "membuangnya ke tempat sampah umum",
      "membakarnya"
    ],
    "jawaban": 1,
    "penjelasan": "Upgrade memperpanjang umur dan daur ulang menangani sisanya.",
    "kelas": [
      12
    ]
  }
]);

window.SOAL.sma.hard.esai.push(...[
  {
    "id": "sma10_buku_esai_3",
    "teks": "Perhatikan foto motherboard dengan bagian berlabel A–D. Sebutkan nama dan fungsi masing-masing bagian!",
    "kunciIdeal": "Contoh kunci (sesuaikan foto): A = socket CPU (tempat prosesor); B = slot RAM (memori kerja); C = slot PCIe x16 (kartu grafis/kartu tambahan); D = konektor daya 24-pin (daya utama). Skor 1 poin nama + 1 poin fungsi per bagian.",
    "kataKunci": [
      [
        "socket",
        "soket",
        "cpu",
        "prosesor"
      ],
      [
        "slot ram",
        "ram",
        "memori"
      ],
      [
        "pcie",
        "kartu grafis",
        "gpu",
        "vga"
      ],
      [
        "24",
        "konektor daya",
        "daya utama"
      ],
      [
        "memori kerja",
        "sementara",
        "daya",
        "listrik",
        "kartu tambahan",
        "tempat memasang"
      ]
    ],
    "kelas": [
      10
    ],
    "fotoDasar": "sma10-esai3-motherboard-4-bagian-ditandai",
    "fotoKet": "Foto motherboard dengan 4 bagian ditandai huruf A–D (socket CPU, slot RAM, PCIe x16, konektor 24-pin). Sesuaikan kunci dengan foto"
  },
  {
    "id": "sma11_buku_esai_3",
    "teks": "Perhatikan foto PSU dengan beberapa kabel berkonektor. Sebutkan tiga konektor yang tampak dan ke komponen mana masing-masing dihubungkan!",
    "kunciIdeal": "Contoh: 24-pin ATX → motherboard (daya utama); CPU 8-pin (EPS) → motherboard dekat socket (daya prosesor); PCIe 6+2-pin → kartu grafis; SATA → SSD/HDD. Skor 1 poin nama konektor + 1 poin tujuan untuk tiap konektor.",
    "kataKunci": [
      [
        "24",
        "atx"
      ],
      [
        "motherboard",
        "daya utama"
      ],
      [
        "8 pin",
        "8pin",
        "eps",
        "cpu"
      ],
      [
        "pcie",
        "6 2",
        "kartu grafis",
        "gpu",
        "vga"
      ],
      [
        "sata",
        "ssd",
        "hdd",
        "penyimpanan"
      ]
    ],
    "kelas": [
      11
    ],
    "fotoDasar": "sma11-esai3-psu-modular-kabel-24",
    "fotoKet": "Foto PSU modular dengan kabel 24-pin, CPU 8-pin, PCIe, dan SATA tampak jelas. Sesuaikan kunci dengan foto"
  },
  {
    "id": "sma12_buku_esai_3",
    "teks": "Perhatikan foto pendingin CPU yang penuh debu. Jelaskan dampaknya terhadap komputer dan tindakan perawatan yang tepat!",
    "kunciIdeal": "Debu menghambat aliran udara dan perpindahan panas sehingga suhu naik, terjadi thermal throttling atau mati mendadak, dan umur komponen berkurang. Tindakan: matikan dan cabut daya, bersihkan dengan kuas/blower, periksa/ganti thermal paste bila perlu, pastikan airflow lancar, lakukan perawatan berkala.",
    "kataKunci": [
      [
        "debu"
      ],
      [
        "panas",
        "suhu",
        "overheat",
        "kepanasan"
      ],
      [
        "throttling",
        "lambat",
        "mati",
        "restart",
        "rusak",
        "umur"
      ],
      [
        "bersihkan",
        "membersihkan",
        "kuas",
        "blower"
      ],
      [
        "thermal paste",
        "pasta",
        "airflow",
        "aliran udara",
        "berkala"
      ]
    ],
    "kelas": [
      12
    ],
    "fotoDasar": "sma12-esai3-pendingin-cpu-heatsink-kipas",
    "fotoKet": "Foto pendingin CPU (heatsink dan kipas) yang tertutup debu tebal"
  }
]);

window.SOAL.smk.easy.pg.push(...[
  {
    "id": "smk10_buku_pg_1",
    "teks": "ESD adalah singkatan dari ...",
    "foto": null,
    "pilihan": [
      "Electrostatic Discharge",
      "External Storage Drive",
      "Electronic Safe Device",
      "Energy Saving Display"
    ],
    "jawaban": 0,
    "penjelasan": "ESD = pelepasan muatan listrik statis yang dapat merusak komponen.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk10_buku_pg_2",
    "teks": "Alat pada gambar yang memiliki dua kabel pengukur (probe merah dan hitam) berfungsi untuk ...",
    "foto": null,
    "pilihan": [
      "membersihkan debu",
      "menyambung kabel jaringan",
      "mengencangkan baut",
      "mengukur tegangan, hambatan, dan kontinuitas"
    ],
    "jawaban": 3,
    "penjelasan": "Itu multimeter, dipakai mengukur besaran listrik.",
    "kelas": [
      10
    ],
    "fotoDasar": "smk10-pg2-multimeter-digital-probe-merah",
    "fotoKet": "Foto multimeter digital dengan probe merah dan hitam"
  },
  {
    "id": "smk10_buku_pg_3",
    "teks": "Fungsi thermal paste adalah ...",
    "foto": null,
    "pilihan": [
      "memperbaiki perpindahan panas dari CPU ke heatsink",
      "membersihkan debu",
      "merekatkan CPU ke motherboard secara permanen",
      "menambah kecepatan CPU"
    ],
    "jawaban": 0,
    "penjelasan": "Thermal paste mengisi celah mikro agar panas berpindah lebih baik.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk10_buku_pg_4",
    "teks": "Perlengkapan yang dipakai untuk mencegah ESD saat merakit adalah ...",
    "foto": null,
    "pilihan": [
      "kipas angin",
      "gelang antistatik",
      "sarung tangan wol",
      "obeng magnet"
    ],
    "jawaban": 1,
    "penjelasan": "Gelang antistatik menyalurkan muatan statis ke ground.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk11_buku_pg_1",
    "teks": "Kabel panel depan yang harus diperhatikan polaritasnya (+/–) adalah ...",
    "foto": null,
    "pilihan": [
      "Reset SW",
      "Power LED dan HDD LED",
      "semua sakelar",
      "Power SW"
    ],
    "jawaban": 1,
    "penjelasan": "LED memiliki kutub positif dan negatif; sakelar tidak.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_2",
    "teks": "Pada header panel depan di gambar, pin berlabel 'PWR_SW' dihubungkan dengan kabel ...",
    "foto": null,
    "pilihan": [
      "lampu HDD",
      "tombol power casing",
      "USB",
      "speaker"
    ],
    "jawaban": 1,
    "penjelasan": "PWR_SW dihubungkan ke tombol power.",
    "kelas": [
      11
    ],
    "fotoDasar": "smk11-pg2-header-panel-depan-motherboard",
    "fotoKet": "Foto header panel depan motherboard dengan label PWR_SW, RESET_SW, PWR_LED, HDD_LED dan konektor kabel"
  },
  {
    "id": "smk11_buku_pg_3",
    "teks": "XMP/EXPO pada BIOS/UEFI digunakan untuk ...",
    "foto": null,
    "pilihan": [
      "mengaktifkan profil agar RAM berjalan pada kecepatan yang diiklankan",
      "mengganti sistem operasi",
      "mematikan POST",
      "menghapus data"
    ],
    "jawaban": 0,
    "penjelasan": "XMP/EXPO adalah profil kecepatan RAM.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_4",
    "teks": "Saat POST terdengar beep berulang. Langkah yang tepat adalah ...",
    "foto": null,
    "pilihan": [
      "menyesuaikan dengan tabel beep code pada manual motherboard",
      "mengabaikannya",
      "mengganti casing",
      "menginstal ulang OS"
    ],
    "jawaban": 0,
    "penjelasan": "Arti beep berbeda antar produsen, rujuk manual.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk12_buku_pg_1",
    "teks": "Komputer tidak menyala sama sekali. Pemeriksaan awal yang paling tepat adalah ...",
    "foto": null,
    "pilihan": [
      "mengganti prosesor",
      "memeriksa kabel daya, saklar PSU, dan konektor 24-pin",
      "mengganti keyboard",
      "menginstal ulang OS"
    ],
    "jawaban": 1,
    "penjelasan": "Mulai dari catu daya dan koneksi daya.",
    "kelas": [
      12
    ]
  },
  {
    "id": "smk12_buku_pg_2",
    "teks": "Layar biru dengan pesan kesalahan (BSOD) umumnya disebabkan oleh ...",
    "foto": null,
    "pilihan": [
      "kabel monitor terlalu panjang",
      "keyboard rusak",
      "mouse kotor",
      "driver atau perangkat keras bermasalah"
    ],
    "jawaban": 3,
    "penjelasan": "BSOD berasal dari galat kritis sistem, sering oleh driver/hardware.",
    "kelas": [
      12
    ],
    "fotoDasar": "smk12-pg2-tangkapan-layar-bsod-windows",
    "fotoKet": "Tangkapan layar BSOD Windows"
  },
  {
    "id": "smk12_buku_pg_3",
    "teks": "RAM ECC memiliki kemampuan ...",
    "foto": null,
    "pilihan": [
      "menyimpan data permanen",
      "mengganti baterai",
      "mendeteksi dan memperbaiki error bit",
      "menambah kecepatan prosesor"
    ],
    "jawaban": 2,
    "penjelasan": "ECC = Error-Correcting Code.",
    "kelas": [
      12
    ]
  },
  {
    "id": "smk12_buku_pg_4",
    "teks": "RAID 1 berarti ...",
    "foto": null,
    "pilihan": [
      "data dibagi tanpa cadangan",
      "disk digabung menjadi satu partisi tanpa redundansi",
      "data dihapus otomatis",
      "data disalin (mirroring) ke dua disk"
    ],
    "jawaban": 3,
    "penjelasan": "RAID 1 menyalin data identik pada dua disk.",
    "kelas": [
      12
    ]
  }
]);

window.SOAL.smk.easy.esai.push(...[
  {
    "id": "smk10_buku_esai_1",
    "teks": "Sebutkan dan jelaskan lima aturan K3 yang harus ditaati saat merakit komputer!",
    "kunciIdeal": "Contoh: (1) matikan dan cabut kabel daya; (2) pakai gelang antistatik/lepas listrik statis; (3) pegang komponen pada tepinya; (4) kerja di area kering, rapi, dan terang; (5) gunakan alat sesuai fungsinya; (6) simpan komponen dalam kantong antistatik. Skor 1 poin aturan + 1 poin penjelasan.",
    "kataKunci": [
      [
        "cabut",
        "matikan",
        "kabel daya"
      ],
      [
        "antistatik",
        "statis",
        "esd"
      ],
      [
        "tepi",
        "tepinya",
        "pegang"
      ],
      [
        "kering",
        "rapi",
        "terang",
        "lembap",
        "cairan"
      ],
      [
        "alat",
        "fungsi",
        "kantong"
      ]
    ],
    "kelas": [
      10
    ]
  },
  {
    "id": "smk11_buku_esai_1",
    "teks": "Uraikan langkah perakitan komputer dari persiapan sampai lolos POST!",
    "kunciIdeal": "Persiapan alat dan K3 → pasang CPU → pendingin + thermal paste → RAM → I/O shield dan motherboard ke casing → PSU, penyimpanan, kartu grafis → kabel daya dan panel depan → cable management → pemeriksaan akhir → nyalakan, lihat POST. Skor 1 poin per langkah benar dan berurutan.",
    "kataKunci": [
      [
        "persiapan",
        "alat",
        "k3"
      ],
      [
        "cpu",
        "prosesor"
      ],
      [
        "pendingin",
        "thermal"
      ],
      [
        "ram"
      ],
      [
        "motherboard",
        "casing",
        "shield",
        "standoff"
      ],
      [
        "psu",
        "penyimpanan",
        "kartu grafis"
      ],
      [
        "kabel",
        "panel depan"
      ],
      [
        "post",
        "nyalakan",
        "pemeriksaan",
        "periksa"
      ]
    ],
    "kelas": [
      11
    ]
  },
  {
    "id": "smk12_buku_esai_1",
    "teks": "Komputer rakitan menyala, kipas berputar, tetapi layar tidak menampilkan apa pun. Analisis kemungkinan penyebab dan langkah pengujiannya secara berurutan!",
    "kunciIdeal": "Kemungkinan: kabel monitor/sumber input salah, RAM tidak terpasang benar, GPU bermasalah, CMOS perlu reset, prosesor/motherboard bermasalah. Langkah: cek monitor dan kabel → pasang ulang RAM (coba satu modul/slot lain) → pasang ulang GPU atau pakai output onboard → reset CMOS → periksa kode beep/debug → uji dengan komponen pengganti. Nilai urutan dari yang termudah.",
    "kataKunci": [
      [
        "kabel monitor",
        "monitor",
        "sumber input"
      ],
      [
        "ram"
      ],
      [
        "gpu",
        "kartu grafis",
        "vga",
        "onboard"
      ],
      [
        "cmos",
        "reset"
      ],
      [
        "beep",
        "debug",
        "kode"
      ],
      [
        "komponen pengganti",
        "uji",
        "ganti",
        "coba"
      ]
    ],
    "kelas": [
      12
    ]
  }
]);

window.SOAL.smk.normal.pg.push(...[
  {
    "id": "smk10_buku_pg_5",
    "teks": "Konektor 24-pin berwarna-warni pada gambar dari PSU dipasang ke motherboard sebagai ...",
    "foto": null,
    "pilihan": [
      "kabel monitor",
      "daya utama motherboard",
      "kabel jaringan",
      "kabel data SSD"
    ],
    "jawaban": 1,
    "penjelasan": "24-pin ATX adalah daya utama motherboard.",
    "kelas": [
      10
    ],
    "fotoDasar": "smk10-pg5-kabel-psu-24-pin",
    "fotoKet": "Foto kabel PSU 24-pin dan konektornya pada motherboard"
  },
  {
    "id": "smk10_buku_pg_6",
    "teks": "Standoff pada casing berfungsi untuk ...",
    "foto": null,
    "pilihan": [
      "mendinginkan CPU",
      "menyimpan data",
      "menjaga jarak motherboard dari casing agar tidak korsleting",
      "mengalirkan listrik"
    ],
    "jawaban": 2,
    "penjelasan": "Standoff mengangkat motherboard dari pelat casing.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk10_buku_pg_7",
    "teks": "Pendingin CPU dipasang setelah ...",
    "foto": null,
    "pilihan": [
      "sistem operasi terinstal",
      "CPU terpasang pada socket dan thermal paste diaplikasikan",
      "printer terpasang",
      "monitor dinyalakan"
    ],
    "jawaban": 1,
    "penjelasan": "Urutan: CPU dipasang dulu, lalu thermal paste dan pendingin.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk11_buku_pg_5",
    "teks": "Skema partisi yang digunakan pada sistem UEFI modern dan disk lebih dari 2 TB adalah ...",
    "foto": null,
    "pilihan": [
      "FAT",
      "MBR",
      "NTFS",
      "GPT"
    ],
    "jawaban": 3,
    "penjelasan": "GPT mendukung disk besar dan UEFI.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_6",
    "teks": "Urutan yang tepat setelah OS terpasang adalah ...",
    "foto": null,
    "pilihan": [
      "aplikasi → driver → OS",
      "pembaruan → OS → driver",
      "driver chipset → driver grafis → pembaruan → aplikasi",
      "tidak perlu driver"
    ],
    "jawaban": 2,
    "penjelasan": "Driver penting dipasang sebelum aplikasi agar perangkat berfungsi baik.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_7",
    "teks": "Layar menampilkan pesan 'No bootable device'. Penyebab yang paling mungkin adalah ...",
    "foto": null,
    "pilihan": [
      "kabel LAN lepas",
      "boot order salah atau disk tidak terdeteksi/tidak berisi OS",
      "RAM terlalu besar",
      "monitor rusak"
    ],
    "jawaban": 1,
    "penjelasan": "Komputer tidak menemukan perangkat boot yang valid.",
    "kelas": [
      11
    ],
    "fotoDasar": "smk11-pg7-layar-hitam-pesan-no",
    "fotoKet": "Foto layar hitam dengan pesan 'No bootable device' / 'Reboot and select proper boot device'"
  },
  {
    "id": "smk12_buku_pg_5",
    "teks": "Benchmark adalah ...",
    "foto": null,
    "pilihan": [
      "pengujian kinerja terhadap tolok ukur standar",
      "cara membersihkan debu",
      "jenis kabel",
      "merek casing"
    ],
    "jawaban": 0,
    "penjelasan": "Benchmark mengukur performa komponen/sistem.",
    "kelas": [
      12
    ]
  },
  {
    "id": "smk12_buku_pg_6",
    "teks": "Baterai bulat kecil pada motherboard di gambar (CR2032) yang melemah akan menyebabkan ...",
    "foto": null,
    "pilihan": [
      "kipas berhenti permanen",
      "tanggal/jam dan pengaturan BIOS sering kembali ke awal",
      "keyboard tidak berfungsi",
      "layar pecah"
    ],
    "jawaban": 1,
    "penjelasan": "Baterai CMOS menjaga pengaturan BIOS dan jam saat PC mati.",
    "kelas": [
      12
    ],
    "fotoDasar": "smk12-pg6-baterai-cr2032-motherboard",
    "fotoKet": "Foto baterai CR2032 pada motherboard"
  },
  {
    "id": "smk12_buku_pg_7",
    "teks": "Contoh perawatan preventif adalah ...",
    "foto": null,
    "pilihan": [
      "membersihkan debu secara berkala",
      "mengganti PSU yang terbakar",
      "menginstal ulang OS setelah virus",
      "mengganti HDD yang sudah rusak"
    ],
    "jawaban": 0,
    "penjelasan": "Preventif dilakukan sebelum rusak.",
    "kelas": [
      12
    ]
  }
]);

window.SOAL.smk.normal.esai.push(...[
  {
    "id": "smk10_buku_esai_2",
    "teks": "Perhatikan foto bagian dalam PC rakitan yang diberi nomor 1–5. Sebutkan nama dan fungsi tiap komponen!",
    "kunciIdeal": "Contoh kunci (sesuaikan foto): 1 = prosesor/pendingin; 2 = RAM; 3 = motherboard; 4 = PSU; 5 = SSD/HDD. Fungsi sesuai materi. Skor 1 poin nama + 1 poin fungsi per nomor.",
    "kataKunci": [
      [
        "prosesor",
        "cpu",
        "pendingin"
      ],
      [
        "ram",
        "memori"
      ],
      [
        "motherboard",
        "papan induk"
      ],
      [
        "psu",
        "power supply",
        "catu daya"
      ],
      [
        "ssd",
        "hdd",
        "penyimpanan"
      ],
      [
        "fungsi",
        "instruksi",
        "daya",
        "menyimpan",
        "menghubungkan",
        "memproses"
      ]
    ],
    "kelas": [
      10
    ],
    "fotoDasar": "smk10-esai2-bagian-dalam-pc-rakitan",
    "fotoKet": "Foto bagian dalam PC rakitan dengan 5 komponen diberi nomor 1–5. Sesuaikan kunci dengan foto"
  },
  {
    "id": "smk11_buku_esai_2",
    "teks": "Jelaskan fungsi tiap kabel panel depan pada foto dan cara memasangnya dengan benar!",
    "kunciIdeal": "Power SW: menyalakan komputer; Reset SW: memulai ulang; Power LED: indikator menyala (perhatikan polaritas); HDD LED: indikator aktivitas disk (perhatikan polaritas). Pasang sesuai diagram pin manual motherboard; sakelar tidak berpolaritas, LED berpolaritas.",
    "kataKunci": [
      [
        "power sw",
        "power switch",
        "tombol power",
        "menyalakan"
      ],
      [
        "reset"
      ],
      [
        "power led",
        "led"
      ],
      [
        "hdd led",
        "aktivitas",
        "indikator"
      ],
      [
        "polaritas",
        "positif",
        "negatif",
        "kutub"
      ],
      [
        "manual",
        "diagram",
        "pin"
      ]
    ],
    "kelas": [
      11
    ],
    "fotoDasar": "smk11-esai2-kabel-panel-depan-casing",
    "fotoKet": "Foto kabel panel depan casing (PWR SW, RESET SW, PWR LED, HDD LED) dan header motherboard"
  },
  {
    "id": "smk12_buku_esai_2",
    "teks": "Buatlah rancangan isi laporan perakitan komputer dan jelaskan fungsi tiap bagiannya!",
    "kunciIdeal": "Contoh: identitas pekerjaan/teknisi (pertanggungjawaban); daftar komponen dan nomor seri (inventaris, garansi); langkah kerja (rekam proses); hasil pengujian (bukti keberhasilan); masalah dan solusi (rujukan masa depan); kesimpulan/serah terima. Nilai kelengkapan dan kejelasan fungsi.",
    "kataKunci": [
      [
        "identitas",
        "teknisi",
        "pekerjaan"
      ],
      [
        "daftar komponen",
        "komponen",
        "nomor seri",
        "inventaris"
      ],
      [
        "langkah kerja",
        "langkah",
        "proses"
      ],
      [
        "hasil pengujian",
        "pengujian",
        "uji"
      ],
      [
        "masalah",
        "solusi"
      ],
      [
        "kesimpulan",
        "serah terima"
      ]
    ],
    "kelas": [
      12
    ]
  }
]);

window.SOAL.smk.hard.pg.push(...[
  {
    "id": "smk10_buku_pg_8",
    "teks": "Pada socket prosesor di gambar, tuas penahan harus ... sebelum CPU diletakkan.",
    "foto": null,
    "pilihan": [
      "diberi thermal paste",
      "dikunci rapat",
      "dibuka dan tanda segitiga CPU disejajarkan dengan tanda pada socket",
      "dilepas dan dibuang"
    ],
    "jawaban": 2,
    "penjelasan": "Tuas dibuka, CPU diletakkan sesuai tanda, baru dikunci.",
    "kelas": [
      10
    ],
    "fotoDasar": "smk10-pg8-socket-lga-tuas-terbuka",
    "fotoKet": "Foto socket LGA dengan tuas terbuka dan tanda segitiga pada socket dan CPU"
  },
  {
    "id": "smk10_buku_pg_9",
    "teks": "Hal yang harus dipastikan sebelum menyalakan PC rakitan pertama kali adalah ...",
    "foto": null,
    "pilihan": [
      "semua kabel daya dan panel depan terpasang dan tidak ada baut/benda asing tertinggal",
      "casing sudah dicat",
      "hanya monitor menyala",
      "kabel LAN terpasang"
    ],
    "jawaban": 0,
    "penjelasan": "Pemeriksaan akhir mencegah korsleting dan kerusakan.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk10_buku_pg_10",
    "teks": "Tindakan yang benar saat memasang atau melepas komponen adalah ...",
    "foto": null,
    "pilihan": [
      "memakai tangan basah",
      "menyentuh pin prosesor",
      "melakukannya saat PC menyala",
      "mencabut kabel daya terlebih dahulu"
    ],
    "jawaban": 3,
    "penjelasan": "Selalu putuskan daya sebelum memasang/melepas komponen.",
    "kelas": [
      10
    ]
  },
  {
    "id": "smk11_buku_pg_8",
    "teks": "Aplikasi yang lazim dipakai untuk menguji RAM adalah ...",
    "foto": null,
    "pilihan": [
      "Photoshop",
      "WinZip",
      "Notepad",
      "MemTest86"
    ],
    "jawaban": 3,
    "penjelasan": "MemTest86 menguji RAM dari luar sistem operasi.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_9",
    "teks": "Kabel SATA data berfungsi menghubungkan ...",
    "foto": null,
    "pilihan": [
      "RAM dengan CPU",
      "PSU dengan monitor",
      "motherboard dengan HDD/SSD SATA",
      "kipas dengan casing"
    ],
    "jawaban": 2,
    "penjelasan": "Daya SSD/HDD SATA disuplai kabel daya SATA dari PSU, data lewat kabel SATA.",
    "kelas": [
      11
    ]
  },
  {
    "id": "smk11_buku_pg_10",
    "teks": "Motherboard dengan 4 slot RAM. Jika hanya memasang 2 modul untuk dual channel, slot yang dipakai ...",
    "foto": null,
    "pilihan": [
      "berselang-seling sesuai petunjuk manual (biasanya slot ke-2 dan ke-4)",
      "dua slot paling dekat PSU",
      "dipasang sembarang",
      "dua slot paling kiri"
    ],
    "jawaban": 0,
    "penjelasan": "Pola slot dual channel tercantum di manual motherboard.",
    "kelas": [
      11
    ],
    "fotoDasar": "smk11-pg10-motherboard-4-slot-ram",
    "fotoKet": "Foto motherboard dengan 4 slot RAM berwarna selang-seling (A1, A2, B1, B2)"
  },
  {
    "id": "smk12_buku_pg_8",
    "teks": "Sebelum meng-upgrade CPU, hal yang wajib dicek adalah ...",
    "foto": null,
    "pilihan": [
      "ukuran monitor",
      "warna casing",
      "dukungan socket dan versi BIOS motherboard",
      "merek mouse"
    ],
    "jawaban": 2,
    "penjelasan": "CPU baru harus cocok dengan socket dan didukung BIOS.",
    "kelas": [
      12
    ]
  },
  {
    "id": "smk12_buku_pg_9",
    "teks": "Perbedaan perawatan korektif dan preventif adalah ...",
    "foto": null,
    "pilihan": [
      "korektif setelah kerusakan terjadi, preventif sebelum terjadi",
      "keduanya sama-sama sebelum rusak",
      "tidak ada perbedaan",
      "korektif sebelum rusak, preventif sesudah rusak"
    ],
    "jawaban": 0,
    "penjelasan": "Korektif memperbaiki kerusakan, preventif mencegahnya.",
    "kelas": [
      12
    ]
  },
  {
    "id": "smk12_buku_pg_10",
    "teks": "Thermal paste pada gambar tampak mengering dan retak. Gejala yang paling mungkin adalah ...",
    "foto": null,
    "pilihan": [
      "speaker berdengung",
      "suhu CPU tinggi walau pendingin berputar",
      "monitor mati",
      "internet lambat"
    ],
    "jawaban": 1,
    "penjelasan": "Thermal paste kering mengurangi perpindahan panas sehingga suhu naik.",
    "kelas": [
      12
    ],
    "fotoDasar": "smk12-pg10-thermal-paste-lama-kering",
    "fotoKet": "Foto thermal paste lama yang kering/retak pada permukaan CPU dan heatsink"
  }
]);

window.SOAL.smk.hard.esai.push(...[
  {
    "id": "smk10_buku_esai_3",
    "teks": "Uraikan langkah memasang CPU dan pendingin pada motherboard dengan benar!",
    "kunciIdeal": "Buka tuas socket → sejajarkan tanda segitiga CPU dengan tanda socket → letakkan CPU tanpa menekan → kunci tuas → oleskan thermal paste secukupnya (sebesar butir beras) → pasang heatsink/pendingin dan kencangkan secara menyilang → sambungkan kabel kipas ke header CPU_FAN. Catatan: sebagian pendingin bawaan sudah ber-thermal pad.",
    "kataKunci": [
      [
        "tuas",
        "buka"
      ],
      [
        "segitiga",
        "tanda",
        "sejajarkan"
      ],
      [
        "letakkan",
        "tanpa menekan",
        "jangan ditekan",
        "kunci"
      ],
      [
        "thermal paste",
        "pasta"
      ],
      [
        "heatsink",
        "pendingin",
        "cooler"
      ],
      [
        "cpu fan",
        "kipas",
        "kabel kipas",
        "header",
        "menyilang",
        "kencangkan"
      ]
    ],
    "kelas": [
      10
    ]
  },
  {
    "id": "smk11_buku_esai_3",
    "teks": "Jelaskan prosedur instalasi sistem operasi pada komputer rakitan baru menggunakan flashdisk bootable!",
    "kunciIdeal": "Buat flashdisk bootable → pasang ke PC → masuk UEFI, atur boot dari flashdisk → mulai installer → pilih partisi (GPT) → proses instalasi → konfigurasi awal → pasang driver chipset/grafis/audio/jaringan → pembaruan → cabut flashdisk. Nilai urutan dan kelengkapan.",
    "kataKunci": [
      [
        "flashdisk",
        "bootable"
      ],
      [
        "uefi",
        "bios",
        "boot",
        "urutan boot"
      ],
      [
        "installer",
        "instalasi",
        "mulai"
      ],
      [
        "partisi",
        "gpt",
        "disk"
      ],
      [
        "driver"
      ],
      [
        "pembaruan",
        "update",
        "perbarui",
        "konfigurasi"
      ]
    ],
    "kelas": [
      11
    ]
  },
  {
    "id": "smk12_buku_esai_3",
    "teks": "Perhatikan foto PC dengan kabel berantakan dan debu menumpuk. Identifikasi kekurangannya dan jelaskan perbaikannya!",
    "kunciIdeal": "Kekurangan: kabel menghalangi aliran udara, debu menumpuk, risiko panas berlebih dan sulit perawatan. Perbaikan: matikan/cabut daya; bersihkan debu; rapikan kabel dengan cable tie dan jalur belakang tray; pastikan aliran udara depan–belakang lancar; jadwalkan perawatan berkala.",
    "kataKunci": [
      [
        "kabel"
      ],
      [
        "debu"
      ],
      [
        "airflow",
        "aliran udara",
        "udara",
        "panas"
      ],
      [
        "rapikan",
        "cable tie",
        "cable management",
        "manajemen kabel",
        "ikat"
      ],
      [
        "bersihkan",
        "membersihkan",
        "kuas",
        "blower",
        "berkala",
        "perawatan"
      ]
    ],
    "kelas": [
      12
    ],
    "fotoDasar": "smk12-esai3-bagian-dalam-pc-kabel",
    "fotoKet": "Foto bagian dalam PC dengan kabel menumpuk dan debu tebal"
  }
]);

