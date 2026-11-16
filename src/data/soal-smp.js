// src/data/soal-smp.js
// Bank Data Soal Latihan Merakit PC untuk Tingkat SMP (Sekolah Menengah Pertama)
// Terbagi dalam 3 tingkat kesulitan: EASY, NORMAL, dan HARD

window.SOAL = window.SOAL || {};

window.SOAL.smp = {
  // ==========================================
  // LEVEL EASY: Pengenalan Nama & Fungsi Dasar Komponen
  // ==========================================
  easy: {
    pg: [
      {
        id: "smp_easy_pg_1",
        teks: "Komponen komputer yang sering disebut sebagai 'otak komputer' dan bertugas memproses semua instruksi dan perhitungan adalah...",
        foto: "assets/images/soal_cpu.svg",
        fotoDasar: "soal-smp-easy-cpu",
        pilihan: [
          "Power Supply Unit (PSU)",
          "Central Processing Unit (CPU)",
          "Harddisk Drive (HDD)",
          "Kipas Pendingin (Fan)"
        ],
        jawaban: 1, // B = CPU
        penjelasan: "CPU (Central Processing Unit) atau prosesor adalah inti pemroses instruksi utama di dalam komputer yang menjalankan sistem operasi dan berbagai aplikasi.",
        kelas: []
      },
      {
        id: "smp_easy_pg_2",
        teks: "Papan sirkuit utama berukuran besar tempat menempelnya prosesor, memori RAM, dan kartu grafis disebut...",
        foto: null,
        pilihan: [
          "Motherboard / Papan Induk",
          "Sound Card",
          "Heatsink",
          "Stabilizer Listrik"
        ],
        jawaban: 0, // A = Motherboard
        penjelasan: "Motherboard adalah papan induk sirkuit utama yang menghubungkan seluruh komponen dan jalur komunikasi antar-hardware pada komputer.",
        kelas: []
      },
      {
        id: "smp_easy_pg_3",
        teks: "Manakah alat yang digunakan untuk mencegah kerusakan komponen komputer akibat sengatan listrik statis dari tubuh perakit?",
        foto: "assets/images/soal_gelang.svg",
        fotoDasar: "soal-smp-easy-gelang-antistatik",
        pilihan: [
          "Sarung Tangan Karet Tebal",
          "Gelang Antistatis (Anti-Static Wrist Strap)",
          "Obeng Plus Bermagnet",
          "Palu Karet Kecil"
        ],
        jawaban: 1, // B = Gelang Antistatis
        penjelasan: "Gelang antistatis berfungsi mengalirkan kelebihan muatan listrik statis dari tubuh manusia ke ground/sasis agar komponen semikonduktor sensitif tidak rusak.",
        kelas: []
      },
      {
        id: "smp_easy_pg_4",
        teks: "Komponen yang bertugas menyuplai daya listrik dan mengubah arus AC dari dinding rumah menjadi arus DC untuk komputer adalah...",
        foto: null,
        pilihan: [
          "RAM (Random Access Memory)",
          "Monitor",
          "Power Supply Unit (PSU)",
          "Optical DVD Drive"
        ],
        jawaban: 2, // C = PSU
        penjelasan: "PSU (Power Supply Unit) adalah perangkat yang mengonversi arus listrik AC bertegangan tinggi dari stopkontak menjadi tegangan rendah DC (12V, 5V, 3.3V) untuk komponen internal PC.",
        kelas: []
      },
      {
        id: "smp_easy_pg_5",
        teks: "Memori komputer yang bersifat sementara (data akan hilang saat komputer dimatikan) dan digunakan untuk menyimpan program yang sedang aktif berjalan adalah...",
        foto: null,
        pilihan: [
          "RAM (Random Access Memory)",
          "SSD (Solid State Drive)",
          "Flashdisk USB",
          "CD-ROM"
        ],
        jawaban: 0, // A = RAM
        penjelasan: "RAM merupakan memori volatile berkecepatan tinggi yang menyimpan data sementara saat komputer hidup. Mematikan komputer akan membersihkan seluruh isi RAM.",
        kelas: [7, 8] // Khusus kurikulum pengenalan kelas 7 dan 8
      }
    ],
    esai: [
      {
        id: "smp_easy_esai_1",
        teks: "Sebutkan fungsi utama dari pasta termal (thermal paste) yang dioleskan tipis di antara prosesor dan kipas pendingin!",
        kunciIdeal: "Fungsi pasta termal adalah mengisi celah udara mikroskopis antara permukaan prosesor dan pendingin agar panas dari prosesor dapat dihantarkan dengan optimal ke heatsink pendingin.",
        kataKunci: [
          ["mengisi", "menutup", "merapatkan", "celah", "ruang", "udara"],
          ["menghantarkan", "mengalirkan", "menyalurkan", "meredam", "transfer"],
          ["panas", "suhu", "kalor", "thermal", "prosesor", "cpu", "heatsink", "pendingin"]
        ],
        kelas: []
      },
      {
        id: "smp_easy_esai_2",
        teks: "Jelaskan mengapa kita tidak boleh menekan prosesor secara paksa saat memasukkannya ke soket motherboard!",
        kunciIdeal: "Karena soket prosesor dirancang dengan sistem Zero Insertion Force. Menekan paksa dapat membengkokkan atau mematahkan jarum-jarum pin tembaga soket yang sangat halus sehingga merusak motherboard atau prosesor.",
        kataKunci: [
          ["bengkok", "patah", "rusak", "cacat", "patahkan"],
          ["pin", "jarum", "kaki", "tembaga", "konektor"],
          ["soket", "socket", "prosesor", "cpu", "motherboard"]
        ],
        kelas: [8, 9]
      }
    ]
  },

  // ==========================================
  // LEVEL NORMAL: Fungsi, Perbedaan, & Kecocokan Komponen
  // ==========================================
  normal: {
    pg: [
      {
        id: "smp_normal_pg_1",
        teks: "Mengapa media penyimpanan SSD jauh lebih cepat dalam membuka aplikasi dan booting Windows dibandingkan Harddisk (HDD) konvensional?",
        foto: null,
        pilihan: [
          "Karena SSD menggunakan piringan cakram magnetik berputar sangat cepat",
          "Karena SSD menggunakan chip memori flash tanpa komponen mekanis yang bergerak",
          "Karena SSD membutuhkan kabel daya listrik yang lebih besar",
          "Karena kapasitas SSD selalu lebih besar daripada HDD"
        ],
        jawaban: 1, // B = chip memori flash
        penjelasan: "SSD bekerja berbasis chip flash memory semikonduktor tanpa piringan motorik mekanis, sehingga waktu pencarian data (seek time) mendekati instan.",
        kelas: []
      },
      {
        id: "smp_normal_pg_2",
        teks: "Perhatikan gambar konektor berikut! Kabel tebal dengan 24 pin ini dipasang langsung ke motherboard untuk memberikan daya utama. Apa nama kabel ini?",
        foto: "assets/images/soal_kabel_24pin.svg",
        fotoDasar: "soal-smp-normal-kabel-24-pin",
        pilihan: [
          "Kabel Daya SATA",
          "Kabel ATX 24-Pin",
          "Kabel Front Panel Audio",
          "Kabel PCIe 8-Pin GPU"
        ],
        jawaban: 1, // B = ATX 24-Pin
        penjelasan: "Kabel ATX 24-Pin adalah kabel catu daya utama dari PSU yang mengalirkan arus listrik DC multifasa ke seluruh sirkuit dasar motherboard.",
        kelas: []
      },
      {
        id: "smp_normal_pg_3",
        teks: "Saat memasang RAM pada slot motherboard, tanda fisik yang menjamin posisi RAM tidak terpasang terbalik adalah...",
        foto: null,
        pilihan: [
          "Warna stiker pada badan RAM",
          "Takik (notch/celah pembagi) di bagian pin bawah RAM",
          "Ketebalan pelat heatsink pendingin RAM",
          "Panjang kabel penghubung RAM"
        ],
        jawaban: 1, // B = Takik
        penjelasan: "Setiap generasi RAM memiliki takik celah (notch) dengan posisi asimetris yang harus presisi sejajar dengan tonjolan pada slot motherboard.",
        kelas: []
      },
      {
        id: "smp_normal_pg_4",
        teks: "Apa fungsi baut penyangga kuningan (standoff) yang dipasang di antara rangka casing dan motherboard?",
        foto: null,
        pilihan: [
          "Menambah berat komputer agar tidak bergeser",
          "Mencegah bagian belakang papan sirkuit motherboard bersentuhan langsung dengan pelat logam casing sehingga tidak korsleting",
          "Mengalirkan udara panas keluar dari dalam casing",
          "Sebagai penerima sinyal Wi-Fi dari luar"
        ],
        jawaban: 1, // B = Mencegah korsleting
        penjelasan: "Standoff berfungsi memberikan jarak pemisah yang aman antara solderan pin di bawah motherboard dan logam casing untuk mencegah hubung singkat (short circuit).",
        kelas: []
      },
      {
        id: "smp_normal_pg_5",
        teks: "Manakah pasangan komponen komputer yang harus memiliki tipe soket yang sama persis agar dapat terpasang bersama?",
        foto: null,
        pilihan: [
          "Monitor dengan Keyboard",
          "Prosesor (CPU) dengan Motherboard",
          "Kipas Casing dengan Power Supply",
          "Mouse dengan Flashdisk"
        ],
        jawaban: 1, // B = CPU dengan Motherboard
        penjelasan: "Prosesor dan motherboard harus memiliki tipe soket yang identik (contoh: soket Intel LGA1700 atau AMD AM4/AM5) agar dudukan pin dan chipsets saling cocok.",
        kelas: [8, 9]
      }
    ],
    esai: [
      {
        id: "smp_normal_esai_1",
        teks: "Jelaskan apa perbedaan utama fungsi antara RAM dan media penyimpanan (SSD/HDD) pada komputer!",
        kunciIdeal: "RAM berfungsi menyimpan data dan program yang sedang aktif secara sementara dengan kecepatan sangat tinggi (bersifat volatile/hilang saat mati). Sedangkan SSD/HDD berfungsi menyimpan data, berkas dokumen, dan sistem operasi secara permanen (non-volatile) meskipun komputer dimatikan.",
        kataKunci: [
          ["ram", "sementara", "aktif", "cepat", "volatile"],
          ["ssd", "hdd", "penyimpanan", "permanen", "simpan", "mati", "non-volatile"],
          ["data", "aplikasi", "sistem", "file", "berkas"]
        ],
        kelas: []
      },
      {
        id: "smp_normal_esai_2",
        teks: "Mengapa manajemen kabel (merapikan kabel) di dalam casing komputer sangat penting dilakukan saat merakit PC?",
        kunciIdeal: "Manajemen kabel penting agar aliran sirkulasi udara dingin dan pembuangan udara panas (airflow) di dalam casing berjalan lancar, mencegah komponen kepanasan (overheating), dan mencegah kabel tersangkut pada bilah kipas yang berputar.",
        kataKunci: [
          ["aliran", "sirkulasi", "udara", "airflow", "lancar"],
          ["panas", "suhu", "dingin", "overheat", "pendinginan"],
          ["kipas", "tersangkut", "rapi", "estetika"]
        ],
        kelas: [8, 9]
      }
    ]
  },

  // ==========================================
  // LEVEL HARD: Analisis, Urutan Perakitan, & Troubleshooting
  // ==========================================
  hard: {
    pg: [
      {
        id: "smp_hard_pg_1",
        teks: "Setelah selesai merakit PC, tombol daya ditekan: kipas CPU berputar sebentar lalu mati, lampu monitor tetap gelap, dan terdengar bunyi 'beep' berulang kali. Kemungkinan besar masalah terjadi pada...",
        foto: null,
        pilihan: [
          "Kabel monitor HDMI kendor",
          "Keping RAM belum terpasang rapat hingga mengunci sempurna di slotnya",
          "Mouse USB belum dicolokkan ke port belakang",
          "Kipas casing berputar terlalu lambat"
        ],
        jawaban: 1, // B = RAM belum rapat
        penjelasan: "Pemasangan RAM yang kurang rapat atau kontak pin kotor adalah penyebab paling umum kegagalan POST (Power-On Self-Test) dengan gejala kipas menyala sesaat lalu mati atau bunyi bip kode memori.",
        kelas: []
      },
      {
        id: "smp_hard_pg_2",
        teks: "Perhatikan kabel kecil berlabel 'POWER SW' dari panel depan casing berikut! Ke bagian manakah kabel sakelar daya ini wajib ditancapkan?",
        foto: "assets/images/soal_front_panel.svg",
        fotoDasar: "soal-smp-hard-kabel-power-sw",
        pilihan: [
          "Slot PCIe x16 kartu grafis",
          "Pin Header Front Panel di motherboard",
          "Colokan daya kabel SATA dari PSU",
          "Header USB 3.0 samping RAM"
        ],
        jawaban: 1, // B = Pin Header Front Panel
        penjelasan: "Kabel Power SW (Power Switch) dihubungkan ke kelompok pin Front Panel Header motherboard untuk menyambungkan tombol fisik di depan casing dengan sirkuit penyalaan papan induk.",
        kelas: []
      },
      {
        id: "smp_hard_pg_3",
        teks: "Urutan langkah perakitan komputer yang paling aman dan efisien sebelum motherboard dimasukkan ke dalam casing adalah...",
        foto: null,
        pilihan: [
          "Pasang Motherboard di casing -> Pasang CPU -> Pasang RAM -> Pasang Kipas",
          "Pasang CPU di motherboard -> Pasang RAM -> Pasang SSD M.2 -> Pasang Pendingin CPU -> Baru masukkan ke casing",
          "Pasang Catu Daya PSU -> Pasang Monitor -> Pasang Kabel Listrik Dinding -> Pasang CPU",
          "Pasang Kartu Grafis GPU -> Pasang Casing -> Pasang RAM -> Pasang Motherboard"
        ],
        jawaban: 1, // B = Pasang CPU, RAM, SSD di luar dulu
        penjelasan: "Memasang CPU, RAM, SSD M.2, dan cooler di luar casing (di atas kotak motherboard) memberikan ruang gerak luas dan mencegah benturan tangan ke dinding sasis casing yang sempit.",
        kelas: []
      },
      {
        id: "smp_hard_pg_4",
        teks: "Jika Anda mengoleskan pasta termal terlalu tebal dan berlebihan hingga meluber keluar dari permukaan prosesor ke sirkuit motherboard, akibat buruk yang bisa terjadi adalah...",
        foto: null,
        pilihan: [
          "Prosesor akan menjadi sangat dingin beku",
          "Dapat memicu korsleting listrik jika pasta mengandung bahan logam perak dan suhu prosesor justru sulit turun karena pasta terlalu tebal",
          "Kapasitas penyimpanan harddisk akan berkurang drastis",
          "Kecepatan kipas casing akan terkunci di 0 RPM"
        ],
        jawaban: 1, // B = Korsleting dan transfer panas terhambat
        penjelasan: "Lapisan pasta yang terlampau tebal justru berperan sebagai isolator penahan panas alih-alih penghantar, dan pasta berbahan konduktif dapat mengalirkan listrik liar ke sirkuit kecil di sekitar soket.",
        kelas: []
      },
      {
        id: "smp_hard_pg_5",
        teks: "Ketika komputer dinyalakan, layar menampilkan pesan: 'Reboot and Select proper Boot device or Insert Boot Media in selected Boot device'. Artinya adalah...",
        foto: null,
        pilihan: [
          "Komputer tidak menemukan sistem operasi (seperti Windows) pada media penyimpanan yang terpasang",
          "Kabel keyboard USB terlepas",
          "Prosesor mengalami panas berlebih di atas 90 derajat Celsius",
          "Kipas catu daya PSU mati total"
        ],
        jawaban: 0, // A = Tidak menemukan OS
        penjelasan: "Pesan tersebut muncul saat BIOS berhasil melewati tes hardware (POST), namun tidak mendeteksi partisi sistem operasi (bootable OS) pada SSD/HDD atau urutan boot priority keliru.",
        kelas: [8, 9]
      }
    ],
    esai: [
      {
        id: "smp_hard_esai_1",
        teks: "Sebutkan 3 hal penting yang wajib diperiksa jika komputer yang baru selesai dirakit sama sekali tidak menyala (lampu mati, kipas tidak berputar) saat tombol power ditekan!",
        kunciIdeal: "1. Memastikan sakelar saklar I/O di belakang PSU sudah berada pada posisi 'I' (On) dan kabel colokan dinding tertancap erat. 2. Memeriksa kabel Front Panel (Power SW) apakah sudah terpasang di pin header motherboard dengan benar. 3. Memeriksa kabel daya utama ATX 24-Pin dan kabel 4/8-Pin CPU apakah sudah terkunci rapat.",
        kataKunci: [
          ["sakelar", "saklar", "switch", "psu", "on", "listrik", "colokan", "kabel"],
          ["front", "panel", "power", "sw", "pin", "header", "tombol"],
          ["24-pin", "24", "atx", "cpu", "daya", "terkunci", "rapat"]
        ],
        kelas: []
      },
      {
        id: "smp_hard_esai_2",
        teks: "Mengapa kita tidak boleh menaruh motherboard di atas bagian luar kantong plastik antistatis kemasannya saat melakukan perakitan?",
        kunciIdeal: "Karena lapisan luar kantong plastik antistatis dilapisi zat konduktif untuk memantulkan listrik statis dari luar. Menaruh motherboard yang beraliran listrik atau memiliki baterai CMOS di atasnya dapat memicu hubung singkat (korsleting) antar-solderan di bawah PCB.",
        kataKunci: [
          ["luar", "plastik", "kantong", "antistatis", "esd"],
          ["konduktif", "menghantarkan", "aliran", "lapisan"],
          ["korsleting", "korslet", "hubung", "singkat", "short"]
        ],
        kelas: [9]
      }
    ]
  }
};
