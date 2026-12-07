// src/data/materi-smp.js
// Data Materi Pembelajaran Merakit PC untuk Tingkat SMP (Sekolah Menengah Pertama)
// Bahasa dirancang sederhana, istilah asing dijelaskan secara ramah, fokus pengenalan dasar.

window.MATERI = window.MATERI || {};

window.MATERI.smp = {
  // ALAT-ALAT YANG DIGUNAKAN
  alat: [
    {
      nama: "Obeng Plus Magnetik (Phillips Head #2)",
      foto: "assets/images/alat_obeng_plus.svg",
      fotoDasar: "smp-alat-1-obeng-plus",
      deskripsi: "Obeng berbentuk tanda tambah (+) berukuran sedang dengan ujung bermagnet. Berfungsi untuk memasang dan mengencangkan sekrup motherboard, power supply, dan casing tanpa khawatir sekrup jatuh ke sela-sela komponen.",
      kelas: [] // Tampil untuk semua kelas SMP (7, 8, 9)
    },
    {
      nama: "Gelang Antistatis (Anti-Static Wrist Strap)",
      foto: "assets/images/alat_gelang_antistatis.svg",
      fotoDasar: "smp-alat-2-gelang-antistatik",
      deskripsi: "Gelang kain yang memiliki kabel penjepit ke rangka logam casing. Berfungsi membuang listrik statis dari tubuh kita agar sirkuit kecil pada komponen komputer (seperti prosesor dan RAM) tidak rusak tersengat listrik tanpa sengaja.",
      kelas: []
    },
    {
      nama: "Pengikat Kabel (Cable Ties / Zip Ties)",
      foto: "assets/images/alat_pengikat_kabel.svg",
      fotoDasar: "smp-alat-3-pengikat-kabel",
      deskripsi: "Tali plastik pengikat searah yang digunakan untuk merapikan kumpulan kabel di dalam komputer. Kabel yang rapi membuat aliran udara dingin di dalam casing tetap lancar dan tidak panas.",
      kelas: []
    },
    {
      nama: "Pinset Penjepit Halus",
      foto: "assets/images/alat_pinset.svg",
      fotoDasar: "smp-alat-4-pinset",
      deskripsi: "Alat penjepit logam kecil untuk mengambil sekrup atau benda kecil yang jatuh ke sela sempit di bagian bawah motherboard tanpa perlu membongkar seluruh bagian.",
      kelas: [8, 9] // Khusus pendalaman kelas 8 dan 9
    },
    {
      nama: "Tang Pemotong Kabel Kecil (Cutter Plier)",
      foto: "assets/images/alat_tang_pemotong.svg",
      fotoDasar: "smp-alat-5-tang-pemotong-kabel",
      deskripsi: "Tang bermata tajam kecil khusus memotong sisa ujung tali pengikat kabel (zip ties) agar rapi dan tidak menyenggol bilah kipas pendingin saat berputar.",
      kelas: [9] // Khusus kelas 9
    }
  ],

  // BAHAN-BAHAN YANG DIGUNAKAN (KOMPONEN PC)
  bahan: [
    {
      nama: "Prosesor (CPU - Central Processing Unit)",
      foto: "assets/images/bahan_cpu.svg",
      fotoDasar: "smp-bahan-1-cpu",
      deskripsi: "Sering disebut sebagai 'Otak Komputer'. Komponen chip kecil ini bertugas memproses semua perintah, menghitung data, dan menjalankan program komputer yang kita gunakan.",
      kelas: []
    },
    {
      nama: "Motherboard (Papan Induk)",
      foto: "assets/images/bahan_motherboard.svg",
      fotoDasar: "smp-bahan-2-motherboard",
      deskripsi: "Papan sirkuit utama berukuran besar tempat semua bagian komputer terhubung bersama, mulai dari prosesor, memori RAM, penyimpanan, hingga kabel daya listrik.",
      kelas: []
    },
    {
      nama: "Memori RAM (Random Access Memory)",
      foto: "assets/images/bahan_ram.svg",
      fotoDasar: "smp-bahan-3-ram",
      deskripsi: "Papan memori kerja sementara berkecepatan tinggi. Menyimpan data aplikasi yang sedang aktif dibuka. Jika komputer dimatikan, data di dalam RAM akan hilang kembali bersih.",
      kelas: []
    },
    {
      nama: "Penyimpanan SSD (Solid State Drive)",
      foto: "assets/images/bahan_ssd.svg",
      fotoDasar: "smp-bahan-4-ssd",
      deskripsi: "Media penyimpanan file, lagu, foto, dan sistem operasi Windows/Linux secara permanen. SSD menggunakan teknologi chip tanpa piringan putar sehingga jauh lebih cepat dari harddisk biasa.",
      kelas: []
    },
    {
      nama: "Unit Catu Daya (Power Supply Unit / PSU)",
      foto: "assets/images/bahan_psu.svg",
      fotoDasar: "smp-bahan-5-psu",
      deskripsi: "Kotak penyuplai daya yang mengubah arus listrik bolak-balik (AC) dari colokan dinding rumah menjadi arus searah (DC) bertegangan aman (12V, 5V, 3.3V) untuk seluruh bagian komputer.",
      kelas: []
    },
    {
      nama: "Casing Komputer & Kipas Pendingin",
      foto: "assets/images/bahan_casing.svg",
      fotoDasar: "smp-bahan-6-casing-kipas",
      deskripsi: "Rangka pelindung luar yang terbuat dari logam dan kaca untuk menempatkan seluruh komponen komputer secara kokoh dan mengalirkan udara dingin masuk serta membuang udara panas keluar.",
      kelas: []
    },
    {
      nama: "Pasta Termal (Thermal Paste)",
      foto: "assets/images/bahan_thermal_paste.svg",
      fotoDasar: "smp-bahan-7-pasta-termal",
      deskripsi: "Cairan pasta silikon atau perak yang dioleskan sangat tipis di atas prosesor sebelum memasang pendingin. Berfungsi mengisi celah mikroskopis udara agar panas berpindah sempurna ke heatsink pendingin.",
      kelas: [8, 9] // Pendalaman kelas 8 dan 9
    }
  ],

  // LANGKAH-LANGKAH / TATA CARA MERAKIT
  langkah: [
    {
      judul: "Persiapan Tempat & Menghilangkan Listrik Statis",
      isi: "Siapkan meja kerja yang luas, bersih, dan terang. Hindari merakit di atas karpet berbulu karena mudah menyimpan listrik statis. Pasang gelang antistatis di pergelangan tangan Anda atau sentuh bagian logam casing komputer yang belum dicolok ke listrik untuk melepaskan muatan listrik statis dari tubuh.",
      perhatian: "PENTING: Jangan menyentuh kaki-kaki pin tembaga emas pada prosesor atau motherboard dengan jari kotor berminyak.",
      foto: "assets/images/langkah_1_persiapan.svg",
      fotoDasar: "smp-langkah-1-persiapan-antistatik",
      kelas: []
    },
    {
      judul: "Memasang Prosesor (CPU) pada Motherboard",
      isi: "Buka pengait tuas logam soket CPU di motherboard perlahan ke atas. Perhatikan tanda segitiga kecil berwarna emas di salah satu sudut prosesor dan cocokkan dengan tanda segitiga pada soket motherboard. Letakkan prosesor tanpa ditekan paksa (Zero Insertion Force). Setelah duduk pas, kunci kembali tuas pengaitnya.",
      perhatian: "JANGAN ditekan paksa! Jika posisinya benar, prosesor akan langsung masuk dengan sendirinya tanpa hambatan. Penekanan paksa dapat membengkokkan jarum soket.",
      foto: "assets/images/langkah_2_pasang_cpu.svg",
      fotoDasar: "smp-langkah-2-pasang-cpu",
      kelas: []
    },
    {
      judul: "Memasang Kepingan Memori RAM",
      isi: "Buka klip pengunci plastik di kedua ujung slot RAM. Perhatikan takik (lubang celah kecil pembagi) pada batang RAM dan sejajarkan dengan tonjolan pada slot motherboard. Tekan kedua ujung batang RAM secara merata hingga terdengar bunyi 'klik' tanda pengunci menutup otomatis.",
      perhatian: "Pastikan takik RAM lurus searah dengan slot. RAM tidak akan bisa masuk jika terbalik posisinya.",
      foto: "assets/images/langkah_3_pasang_ram.svg",
      fotoDasar: "smp-langkah-3-pasang-ram",
      kelas: []
    },
    {
      judul: "Memasang Penyimpanan SSD M.2",
      isi: "Cari slot M.2 pada motherboard. Lepaskan sekrup kecil penyangga SSD. Masukkan SSD M.2 dengan posisi miring sekitar 30 derajat ke dalam soket hingga pin kuning masuk pas, dorong ujungnya ke bawah ke arah papan, lalu kencangkan sekrup penahannya perlahan.",
      perhatian: "Gunakan obeng berujung magnet dan jangan mengencangkan sekrup terlalu keras agar papan PCB SSD tidak retak.",
      foto: "assets/images/langkah_4_pasang_ssd.svg",
      fotoDasar: "smp-langkah-4-pasang-ssd-m2",
      kelas: []
    },
    {
      judul: "Memasang Motherboard ke Dalam Casing",
      isi: "Pasang pelindung panel belakang (I/O Shield) pada lubang belakang casing. Pastikan baut penyangga (standoff) kuningan di casing sudah terpasang sesuai lubang baut motherboard. Masukkan motherboard dengan hati-hati, posisikan port colokannya pas di I/O Shield, lalu kencangkan dengan sekrup motherboard secara silang perlahan.",
      perhatian: "Motherboard tidak boleh bersentuhan langsung dengan dinding seng casing tanpa baut penyangga standoff karena bisa memicu korsleting (hubung singkat).",
      foto: "assets/images/langkah_5_pasang_mobo.svg",
      fotoDasar: "smp-langkah-5-pasang-motherboard",
      kelas: []
    },
    {
      judul: "Memasang Power Supply (PSU) dan Menghubungkan Kabel",
      isi: "Pasang PSU di bagian bawah atau belakang casing lalu kencangkan 4 sekrupnya dari luar. Hubungkan kabel utama ATX 24-Pin ke sisi kanan motherboard, kabel daya CPU 4/8-Pin di dekat soket prosesor, kabel daya SATA ke SSD (jika pakai SATA), dan pasang kabel tombol daya (Front Panel Power SW) dengan hati-hati sesuai buku panduan.",
      perhatian: "Periksa kembali setiap colokan daya. Pastikan soket pengunci plastik sudah mengait rapat dan tidak ada kabel yang tersangkut pada kipas pendingin.",
      foto: "assets/images/langkah_6_kabel_daya.svg",
      fotoDasar: "smp-langkah-6-pasang-psu-kabel",
      kelas: []
    },
    {
      judul: "Uji Nyala Pertama (First POST Test)",
      isi: "Hubungkan kabel daya dari monitor ke komputer, pasang keyboard dan mouse USB. Colokkan kabel listrik PSU ke colokan dinding lalu tekan tombol sakelar di belakang PSU ke posisi 'I' (On). Tekan tombol daya utama di depan casing komputer. Amati apakah lampu indikator menyala, kipas berputar lancar, dan layar menampilkan tampilan BIOS awal.",
      perhatian: "Jika terdengar bunyi 'bip' berulang kali atau kipas langsung mati seketika, segera matikan tombol daya untuk memeriksa kembali dudukan RAM dan kabel daya CPU.",
      foto: "assets/images/langkah_7_uji_nyala.svg",
      fotoDasar: "smp-langkah-7-uji-nyala-post",
      kelas: [8, 9] // Langkah lanjutan pengujian
    }
  ]
};
