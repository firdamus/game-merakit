// src/data/soal-sma.js
// Bank Data Soal Latihan Merakit PC untuk Tingkat SMA/SMK
// Terbagi dalam 3 tingkat kesulitan: EASY, NORMAL, dan HARD dengan bobot teknis tinggi

window.SOAL = window.SOAL || {};

window.SOAL.sma = {
  // ==========================================
  // LEVEL EASY: Fondasi Spesifikasi & Terminologi Hardware Modern
  // ==========================================
  easy: {
    pg: [
      {
        id: "sma_easy_pg_1",
        teks: "Perbedaan struktural utama antara tipe soket prosesor LGA (Land Grid Array) dan PGA (Pin Grid Array) adalah...",
        foto: "assets/images/soal_lga_pga.svg",
        fotoDasar: "soal-sma-easy-soket-lga-pga",
        pilihan: [
          "LGA menempatkan pin kontak pada soket motherboard, sedangkan PGA menempatkan pin jarum pada bagian bawah prosesor",
          "LGA hanya dipakai untuk memori RAM, sedangkan PGA untuk prosesor",
          "PGA tidak memerlukan pasta termal, sedangkan LGA wajib pakai pendingin cairan",
          "LGA memiliki konsumsi listrik dua kali lebih boros dibandingkan PGA"
        ],
        jawaban: 0, // A = pin pada soket vs pin pada CPU
        penjelasan: "Pada tipe LGA (seperti Intel LGA1700 atau AMD AM5), pin kontak pegas berada pada soket motherboard. Pada PGA (seperti AMD AM4 lawas), jarum pin emas berada langsung pada substrat CPU.",
        kelas: []
      },
      {
        id: "sma_easy_pg_2",
        teks: "Apa makna sertifikasi '80 Plus Bronze / Gold / Platinum' pada spesifikasi unit Power Supply (PSU)?",
        foto: null,
        pilihan: [
          "Menunjukkan jumlah kabel modular yang disertakan dalam kotak",
          "Tingkat efisiensi konversi daya listrik AC ke DC minimal 80% pada berbagai persentase beban (20%, 50%, 100%)",
          "Kekuatan kipas pendingin dalam menahan suhu hingga 80 derajat Celsius",
          "Garansi penggantian suku cadang selama 80 bulan"
        ],
        jawaban: 1, // B = Efisiensi konversi daya
        penjelasan: "Sertifikasi 80 Plus menguji efisiensi energi PSU. Semakin tinggi sertifikasinya (Bronze, Silver, Gold, Platinum, Titanium), semakin sedikit energi listrik yang terbuang sia-sia menjadi panas.",
        kelas: []
      },
      {
        id: "sma_easy_pg_3",
        teks: "Slot ekspansi pada motherboard yang memiliki bandwidth transmisi tertinggi dan digunakan khusus untuk memasang kartu grafis diskrit (GPU) modern adalah...",
        foto: null,
        pilihan: [
          "PCIe x1",
          "PCIe x4",
          "PCIe x16",
          "SATA III 6Gbps"
        ],
        jawaban: 2, // C = PCIe x16
        penjelasan: "Slot PCIe x16 memiliki 16 jalur transmisi data paralel dua arah berkecepatan tinggi yang terhubung langsung ke kontroler bus prosesor untuk memproses throughput grafis masif.",
        kelas: []
      },
      {
        id: "sma_easy_pg_4",
        teks: "Fitur pada firmware UEFI/BIOS yang berfungsi membaca profil frekuensi, timing latency, dan voltase bawaan pabrik modul RAM berkecepatan tinggi dengan sekali klik adalah...",
        foto: null,
        pilihan: [
          "XMP (Extreme Memory Profile) atau AMD EXPO",
          "Secure Boot Keys Management",
          "Fast Boot Bypass",
          "CSM (Compatibility Support Module)"
        ],
        jawaban: 0, // A = XMP / EXPO
        penjelasan: "XMP (Intel) dan EXPO (AMD) adalah profil overclocking memori tersertifikasi dari produsen RAM agar modul beroperasi pada kecepatan teriklan (misal DDR5-6000MHz CL30) melampaui standar JEDEC bawaan.",
        kelas: []
      },
      {
        id: "sma_easy_pg_5",
        teks: "Protokol transmisi data media penyimpanan NVMe (Non-Volatile Memory Express) memanfaatkan jalur bus...",
        foto: null,
        pilihan: [
          "PCIe (Peripheral Component Interconnect Express)",
          "IDE / PATA Parallel ATA",
          "Serial Port RS-232",
          "LPT Printer Port"
        ],
        jawaban: 0, // A = PCIe
        penjelasan: "SSD NVMe beroperasi di atas jalur transmisi PCI Express langsung, memberikan latensi sangat rendah dan throughput mencapai puluhan gigabit per detik dibandingkan batasan SATA.",
        kelas: [10, 11]
      }
    ],
    esai: [
      {
        id: "sma_easy_esai_1",
        teks: "Jelaskan mengapa konfigurasi RAM Dual-Channel (mengisi slot 2 dan 4 pada motherboard 4-DIMM) menghasilkan performa komputasi lebih tinggi daripada konfigurasi Single-Channel!",
        kunciIdeal: "Konfigurasi Dual-Channel mengaktifkan dua bus pengontrol memori 64-bit secara paralel (menjadi total bandwidth 128-bit), sehingga menggandakan kapasitas transfer data (throughput) antara prosesor dan RAM per siklus detak.",
        kataKunci: [
          ["bandwidth", "lebar", "bus", "jalur", "kapasitas", "throughput"],
          ["ganda", "dua", "kali", "lipat", "melipatgandakan", "128-bit", "sub-channel"],
          ["transfer", "aliran", "kecepatan", "prosesor", "cpu", "memori"]
        ],
        kelas: []
      },
      {
        id: "sma_easy_esai_2",
        teks: "Apa fungsi fitur Active PFC (Power Factor Correction) pada unit catu daya (PSU) komputer berkualitas tinggi?",
        kunciIdeal: "Active PFC berfungsi menyelaraskan fase gelombang arus dan tegangan listrik bolak-balik (AC) mendekati faktor daya 0.95 - 0.99, sehingga mengurangi daya reaktif yang terbuang dan melindungi kestabilan jaringan listrik gedung.",
        kataKunci: [
          ["faktor", "daya", "power", "factor", "efisiensi", "gelombang"],
          ["arus", "tegangan", "fase", "selaras", "harmonik"],
          ["reaktif", "stabil", "terbuang", "kestabilan", "harmonisa"]
        ],
        kelas: [11, 12]
      }
    ]
  },

  // ==========================================
  // LEVEL NORMAL: Analisis Kompatibilitas & Arsitektur Sistem
  // ==========================================
  normal: {
    pg: [
      {
        id: "sma_normal_pg_1",
        teks: "Sebuah sistem PC dirakit dengan CPU TDP 125W (Peak Boost 200W), GPU TGP 285W (Transient Spike 350W), serta periferal lain sekitar 60W. Berapakah kapasitas daya PSU minimum yang disarankan dengan memperhitungkan toleransi beban puncak 30%?",
        foto: null,
        pilihan: [
          "450 Watt",
          "500 Watt",
          "750 - 850 Watt",
          "1200 Watt"
        ],
        jawaban: 2, // C = 750-850W
        penjelasan: "Beban puncak gabungan = 200W + 350W + 60W = 610W. Ditambah margin efisiensi dan keamanan 25-30% menghasilkan rekomendasi PSU 750W hingga 850W agar beroperasi pada kurva efisiensi optimal ~50-70%.",
        kelas: []
      },
      {
        id: "sma_normal_pg_2",
        teks: "Perhatikan gambar indikator Diagnostic Debug LED motherboard berikut! Jika lampu indikator 'VGA' menyala merah solid saat boot, komponen manakah yang bermasalah?",
        foto: "assets/images/soal_debug_led.svg",
        fotoDasar: "soal-sma-normal-debug-led-vga",
        pilihan: [
          "Prosesor tidak terdeteksi",
          "Keping RAM mengalami error timing",
          "Kartu grafis tidak terdeteksi, kabel daya PCIe GPU kendor, atau kabel display tidak terpasang ke port GPU",
          "Media penyimpanan M.2 tidak memiliki partisi EFI"
        ],
        jawaban: 2, // C = VGA / GPU
        penjelasan: "Debug LED VGA menandakan kegagalan inisialisasi subsistem display grafis. Penyebabnya mencakup GPU yang belum duduk pas di PCIe x16, kabel daya PCIe belum dicolok, atau kabel monitor salah colok ke motherboard padahal CPU tanpa iGPU.",
        kelas: []
      },
      {
        id: "sma_normal_pg_3",
        teks: "Apa dampak buruk yang terjadi jika plastik bening pelindung thermal pad pada heatsink pendingin SSD M.2 lupa dilepas saat pemasangan?",
        foto: null,
        pilihan: [
          "SSD M.2 tidak akan terdeteksi di BIOS",
          "Plastik bertindak sebagai isolator termal, menyebabkan panas terperangkap pada controller SSD dan memicu thermal throttling parah",
          "Kabel daya SATA akan korsleting",
          "Lampu RGB motherboard akan berkedip ungu"
        ],
        jawaban: 1, // B = Thermal throttling
        penjelasan: "Plastik pelindung thermal pad memiliki konduktivitas termal sangat buruk. Panas dari controller NAND SSD tidak bisa ditransfer ke pelat aluminium heatsink, mengakibatkan suhu mencapai 80-90C dan penurunan kecepatan baca-tulis drastis.",
        kelas: []
      },
      {
        id: "sma_normal_pg_4",
        teks: "Komponen sirkuit pada motherboard yang bertugas meregulasi tegangan tinggi +12V dari PSU menjadi tegangan presisi rendah dan bersih (~0.8V - 1.4V) untuk inti prosesor (vCore) adalah...",
        foto: null,
        pilihan: [
          "CMOS Battery CR2032",
          "VRM (Voltage Regulator Module) yang terdiri dari MOSFET, Choke, dan Kapasitor",
          "Southbridge Chipset",
          "Realtek Audio Codec IC"
        ],
        jawaban: 1, // B = VRM
        penjelasan: "VRM (Voltage Regulator Module) adalah modul elektronika daya penting di sekeliling soket CPU yang mengubah rail 12V menjadi daya mikro bervoltase presisi tinggi untuk core CPU.",
        kelas: []
      },
      {
        id: "sma_normal_pg_5",
        teks: "Mengapa teknisi tidak boleh menghubungkan dua port daya 8-Pin pada GPU berdaya tinggi (>250W) hanya menggunakan satu kabel splitter pigtail (daisy-chain) tunggal?",
        foto: null,
        pilihan: [
          "Karena dapat melebihi batas rating arus kabel 18 AWG dan konektor PSU sehingga kabel memanas ekstrem atau konektor meleleh",
          "Karena akan memicu distorsi suara pada speaker",
          "Karena kipas GPU tidak akan bisa berputar searah",
          "Karena Windows akan otomatis terinstal ulang"
        ],
        jawaban: 0, // A = Overheating kabel
        penjelasan: "Satu kabel PCIe standar dirating untuk menghantarkan aman daya sekitar 150W. Menggunakan pigtail untuk menarik 300W melalui satu kabel berisiko tinggi memicu overheating pada terminal pin konektor PSU.",
        kelas: [11, 12]
      }
    ],
    esai: [
      {
        id: "sma_normal_esai_1",
        teks: "Jelaskan fungsi dari partisi EFI System Partition (ESP) bertipe FAT32 pada instalasi sistem operasi modern berbasis UEFI dan skema partisi GPT!",
        kunciIdeal: "EFI System Partition (ESP) berfungsi menyimpan berkas bootloader, driver EFI, dan utilitas boot firmware sistem operasi yang dipanggil oleh UEFI motherboard sebelum kendali komputasi diserahkan kepada kernel sistem operasi.",
        kataKunci: [
          ["bootloader", "boot", "booting", "start", "memulai"],
          ["uefi", "firmware", "bios", "fat32", "esp"],
          ["kernel", "sistem", "operasi", "os", "windows", "linux"]
        ],
        kelas: []
      },
      {
        id: "sma_normal_esai_2",
        teks: "Mengapa motherboard dengan form factor ATX memerlukan konfigurasi posisi baut standoff kuningan yang berbeda dari Micro-ATX saat dipasang di casing PC?",
        kunciIdeal: "Karena motherboard ATX memiliki dimensi fisik lebih panjang (305 x 244 mm) dengan 9-10 titik lubang sekrup, sedangkan Micro-ATX lebih pendek (244 x 244 mm). Standoff yang tidak sesuai dapat menusuk jalur sirkuit bawah PCB atau memicu korsleting ke pelat casing.",
        kataKunci: [
          ["dimensi", "ukuran", "panjang", "lubang", "titik", "baut"],
          ["atx", "micro-atx", "form", "factor", "standoff"],
          ["korsleting", "menusuk", "jalur", "pcb", "short", "aman"]
        ],
        kelas: [10, 11]
      }
    ]
  },

  // ==========================================
  // LEVEL HARD: Diagnostic Tingkat Lanjut, Troubleshooting, & Signal Integrity
  // ==========================================
  hard: {
    pg: [
      {
        id: "sma_hard_pg_1",
        teks: "Sebuah PC baru dirakit dengan spesifikasi high-end. Saat dihidupkan, kipas berputar kencang, Diagnostic Debug LED bergantian menyala antara CPU dan DRAM berulang kali tanpa menampilkan gambar ke monitor (boot-looping). Langkah troubleshooting isolasi pertama yang paling sistematis adalah...",
        foto: null,
        pilihan: [
          "Langsung membawa kartu grafis ke tempat servis",
          "Melepas salah satu keping RAM dan menguji boot hanya dengan satu keping RAM di slot A2, serta memeriksa apakah ada pin soket CPU yang tertekuk",
          "Mengganti kabel HDMI monitor dengan kabel DisplayPort",
          "Menginstal ulang sistem operasi lewat flashdisk"
        ],
        jawaban: 1, // B = Uji RAM single-stick A2 dan cek pin soket CPU
        penjelasan: "Memory training failure atau pin soket CPU yang tertekuk (menghubungkan memory controller IMC internal ke DIMM trace) adalah akar masalah siklus loop inisialisasi CPU-DRAM.",
        kelas: []
      },
      {
        id: "sma_hard_pg_2",
        teks: "Perhatikan diagram airflow kipas casing berikut! Konfigurasi tekanan udara manakah yang menghasilkan akumulasi debu paling minim di dalam casing komputer?",
        foto: "assets/images/soal_airflow_casing.svg",
        fotoDasar: "soal-sma-hard-airflow-casing",
        pilihan: [
          "Tekanan Positif (Total volume udara intake bertapis filter debu lebih besar daripada exhaust)",
          "Tekanan Negatif (Total volume udara exhaust lebih besar daripada intake)",
          "Tekanan Nol Tanpa Kipas",
          "Kipas depan dan belakang semuanya ditiupkan ke dalam"
        ],
        jawaban: 0, // A = Positive Pressure dengan filter
        penjelasan: "Positive pressure memaksa udara keluar melalui celah-celah kecil sasis, sehingga mencegah debu tersedot masuk dari lubang-lubang yang tidak berfilter.",
        kelas: []
      },
      {
        id: "sma_hard_pg_3",
        teks: "Pada motherboard dengan topologi penataan jalur memori Daisy-Chain (standar mayoritas motherboard 4-DIMM modern), mengapa memasang 2 keping RAM pada slot A2 dan B2 lebih stabil daripada slot A1 dan B1?",
        foto: null,
        pilihan: [
          "Karena slot A2 dan B2 lebih dekat dengan soket catu daya 24-Pin",
          "Karena slot A2 dan B2 merupakan terminal akhir dari trace PCB; memasang di A1/B1 akan meninggalkan ujung trace terbuka (stub) yang memantulkan interferensi sinyal frekuensi tinggi",
          "Karena slot A1 dan B1 hanya mendukung memori DDR3",
          "Karena slot A2 dan B2 memiliki lampu LED RGB bawaan"
        ],
        jawaban: 1, // B = Signal reflection pada trace stub
        penjelasan: "Pada topologi Daisy Chain, jalur sinyal berjalan dari CPU -> slot 1 -> slot 2. Jika slot 2 kosong, ujung kabel sisa bertindak sebagai antena yang memantulkan gelombang elektromagnetik (signal reflection), menurunkan integritas sinyal XMP/EXPO.",
        kelas: []
      },
      {
        id: "sma_hard_pg_4",
        teks: "Sebuah PC rakitan sering mengalami Blue Screen of Death (BSOD) kode 'WHEA_UNCORRECTABLE_ERROR' saat menjalankan beban komputasi rendering video berat. Hal ini mengindikasikan...",
        foto: null,
        pilihan: [
          "Kerusakan partisi file teks dokumen Word",
          "Kesalahan perangkat keras fisik yang tidak dapat dikoreksi (sering kali ketidakstabilan voltase vCore CPU, panas ekstrem, atau kegagalan PCIe bus SSD/GPU)",
          "Koneksi internet Wi-Fi terputus secara mendadak",
          "Baterai CMOS CR2032 telah habis daya"
        ],
        jawaban: 1, // B = Hardware error vCore/PCIe
        penjelasan: "WHEA (Windows Hardware Error Architecture) menangani hardware uncorrectable errors, biasanya diakibatkan oleh undervoltage, panas berlebih CPU VRM, atau controller PCIe yang crash.",
        kelas: []
      },
      {
        id: "sma_hard_pg_5",
        teks: "Metode pemulihan firmware motherboard ketika BIOS mengalami corrupt setelah gagal update daya mati mendadak, tanpa memerlukan CPU atau RAM terpasang, disebut...",
        foto: null,
        pilihan: [
          "USB BIOS Flashback (Q-Flash Plus / Flash BIOS Button)",
          "Jumper Clear CMOS CLRTC",
          "Pelepasan baterai CR2032 selama 10 detik",
          "Reset tombol Windows + B"
        ],
        jawaban: 0, // A = USB BIOS Flashback
        penjelasan: "Fitur USB BIOS Flashback menggunakan chip mikrokontroler mandiri di motherboard untuk menulis ulang firmware SPI flash ROM langsung dari flashdisk USB tanpa perlu POST CPU/RAM.",
        kelas: [11, 12]
      }
    ],
    esai: [
      {
        id: "sma_hard_esai_1",
        teks: "Jelaskan langkah-langkah sistematis melakukan Clear CMOS untuk mengembalikan setting firmware UEFI/BIOS ke nilai default pabrik jika PC gagal boot setelah pengaturan frekuensi overclocking!",
        kunciIdeal: "1. Matikan PC, cabut kabel listrik PSU dari dinding, dan tekan tombol power casing 10 detik untuk menguras sisa muatan kapasitor. 2. Hubungkan kedua pin jumper CLR_CMOS menggunakan obeng minus selama 5-10 detik (atau tekan tombol Clear CMOS di panel belakang, atau lepaskan baterai koin CR2032 selama 5 menit). 3. Pasang kembali baterai/lepaskan jumper, tancapkan listrik, dan nyalakan PC untuk memicu inisialisasi default BIOS.",
        kataKunci: [
          ["matikan", "cabut", "listrik", "daya", "kabel", "psu"],
          ["jumper", "pin", "clr_cmos", "baterai", "cmos", "cr2032"],
          ["default", "reset", "kembali", "pabrik", "inisialisasi", "bios", "uefi"]
        ],
        kelas: []
      },
      {
        id: "sma_hard_esai_2",
        teks: "Jelaskan fenomena 'Thermal Throttling' pada prosesor modern, bagaimana mekanisme kerjanya untuk mencegah kerusakan silikon, dan apa dampaknya terhadap performa komputer!",
        kunciIdeal: "Thermal Throttling adalah mekanisme proteksi otomatis internal CPU saat sensor suhu mendeteksi ambang batas junction temperature (TjMax ~95C-105C). CPU secara otomatis menurunkan voltase (vCore) dan frekuensi clock (multiplier) untuk mereduksi panas, yang mengakibatkan penurunan performa komputasi dan fps secara drastis.",
        kataKunci: [
          ["suhu", "panas", "tjmax", "batas", "derajat", "celsius", "sensor"],
          ["menurunkan", "reduksi", "kurangi", "clock", "frekuensi", "voltase", "multiplier"],
          ["performa", "drop", "turun", "fps", "melindungi", "silikon", "rusak"]
        ],
        kelas: [11, 12]
      }
    ]
  }
};
