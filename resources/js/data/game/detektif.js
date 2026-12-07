// src/data/game/detektif.js
// Kasus "Detektif Error". pilihan[0] selalu penyebab yang benar; urutannya diacak saat dimainkan.

export const DETEKTIF = {
  smp: [
    {
      judul: "PC tidak menyala sama sekali",
      foto: "game-psu-saklar-belakang",
      gejala: "Tombol power ditekan, tetapi tidak ada lampu, kipas tidak berputar, dan tidak ada suara.",
      pilihan: ["Kabel listrik belum terpasang atau saklar PSU masih OFF", "RAM terlalu banyak", "Mouse belum dicolok", "Wallpaper terlalu gelap"],
      penjelasan: "Tanpa listrik sama sekali, periksa dulu hal paling dasar: kabel daya ke stopkontak dan saklar di belakang PSU harus ON."
    },
    {
      judul: "Kipas berputar, layar hitam, bunyi bip",
      gejala: "PC menyala dan kipas berputar, tetapi layar tetap hitam dan terdengar bunyi bip berulang.",
      pilihan: ["RAM belum terpasang penuh atau tidak terpasang", "Casing terlalu kecil", "Keyboard rusak", "Obeng tertinggal di meja"],
      penjelasan: "Bunyi bip berulang pada banyak motherboard menandakan masalah RAM. Lepas dan pasang kembali RAM sampai klip di kedua sisinya mengunci."
    },
    {
      judul: "Layar hitam padahal PC hidup",
      gejala: "Lampu dan kipas hidup normal, tetapi monitor menampilkan 'No Signal'. PC ini memakai kartu grafis terpisah.",
      pilihan: ["Kabel monitor dicolok ke port motherboard, bukan ke kartu grafis", "Pasta termal terlalu banyak", "SSD terlalu kecil", "Kipas casing terbalik"],
      penjelasan: "Jika ada kartu grafis terpisah, kabel monitor harus dicolok ke port di kartu grafis tersebut."
    },
    {
      judul: "PC sering mati sendiri dan terasa panas",
      gejala: "Setelah dipakai beberapa menit, PC mati sendiri dan bagian atas casing terasa sangat panas.",
      pilihan: ["Pendingin CPU kurang rapat atau pasta termal belum dipasang", "Mouse terlalu berat", "Layar terlalu terang", "RAM terlalu cepat"],
      penjelasan: "CPU yang terlalu panas akan mematikan PC untuk melindungi diri. Periksa pendingin dan pasta termal."
    },
    {
      judul: "Muncul pesan 'No bootable device'",
      foto: "smk11-pg7-layar-hitam-pesan-no",
      gejala: "PC menyala dan layar tampil, tetapi muncul pesan tidak ada perangkat untuk booting.",
      pilihan: ["SSD belum terpasang kencang atau belum terpasang sistem operasi", "Kabel monitor terlalu panjang", "Kipas CPU berisik", "Casing belum dicat"],
      penjelasan: "Pesan ini artinya komputer tidak menemukan drive yang berisi sistem operasi. Cek pemasangan SSD dan pastikan Windows sudah terpasang."
    },
    {
      judul: "Komponen rusak setelah dirakit",
      gejala: "Setelah merakit tanpa persiapan, RAM yang masih baru langsung tidak berfungsi.",
      pilihan: ["Terkena listrik statis karena tidak memakai gelang antistatis", "Terlalu banyak kabel tie", "Warna casing tidak cocok", "Monitor terlalu besar"],
      penjelasan: "Listrik statis dari tubuh bisa merusak komponen. Selalu pakai gelang antistatis atau sentuh logam casing dulu."
    },
    {
      judul: "Baut jatuh ke dalam casing",
      foto: "game-baut-jatuh-casing",
      gejala: "Saat memasang motherboard, sebuah baut kecil jatuh dan menyelip di antara komponen.",
      pilihan: ["Pakai obeng magnetik atau pinset untuk mengambilnya sebelum PC dinyalakan", "Biarkan saja, tidak berbahaya", "Goyang-goyangkan PC yang sedang menyala", "Ganti seluruh komponen"],
      penjelasan: "Logam lepas bisa menyebabkan korsleting. Ambil dengan alat magnetik atau pinset dan pastikan PC mati."
    },
    {
      judul: "Kabel di dalam casing berantakan",
      foto: "smk12-esai3-bagian-dalam-pc-kabel",
      gejala: "Suhu PC lebih tinggi dari biasanya dan kabel menumpuk menghalangi kipas.",
      pilihan: ["Rapikan kabel dengan pengikat kabel agar aliran udara lancar", "Tambah lebih banyak kabel", "Matikan semua kipas", "Tutup lubang casing dengan lakban"],
      penjelasan: "Kabel yang rapi membuat udara mengalir lancar sehingga suhu lebih rendah."
    }
  ],
  sma: [
    {
      judul: "Lampu debug CPU menyala merah",
      foto: "soal-sma-normal-debug-led-vga",
      gejala: "PC tidak mau booting. Indikator debug 'CPU' di motherboard menyala terus.",
      pilihan: ["Kabel daya CPU 8-pin belum terpasang atau CPU belum terpasang benar", "Monitor memakai kabel HDMI", "RAM berwarna hitam", "SSD terlalu besar"],
      penjelasan: "Indikator CPU menandakan masalah di prosesor. Cek kabel EPS 8-pin dan pastikan CPU terpasang pas di soketnya."
    },
    {
      judul: "Tidak ada tampilan dari kartu grafis",
      foto: "game-konektor-pcie-power",
      gejala: "Kipas kartu grafis tidak berputar dan layar tidak menampilkan apa pun.",
      pilihan: ["Kabel daya PCIe tambahan ke kartu grafis belum dicolok", "Pasta termal CPU terlalu tipis", "Casing terlalu bersih", "Kabel front panel terbalik"],
      penjelasan: "Kartu grafis berdaya besar membutuhkan kabel daya PCIe tambahan dari PSU selain dari slot PCIe."
    },
    {
      judul: "PC restart saat bermain game berat",
      gejala: "Saat game berat dijalankan, PC tiba-tiba restart. Saat mengetik biasa tidak ada masalah.",
      pilihan: ["Daya PSU tidak cukup untuk beban puncak komponen", "Wallpaper terlalu besar", "Keyboard tidak mekanik", "Mouse terlalu sensitif"],
      penjelasan: "Beban berat menaikkan kebutuhan daya. Hitung total daya komponen dan pilih PSU dengan cadangan yang cukup."
    },
    {
      judul: "RAM 3200 MHz hanya berjalan 2133 MHz",
      gejala: "Spesifikasi RAM tertulis 3200 MHz, tetapi di sistem terbaca jauh lebih rendah.",
      pilihan: ["Profil XMP/EXPO belum diaktifkan di UEFI/BIOS", "Casing terlalu sempit", "Kabel SATA longgar", "Pendingin terlalu besar"],
      penjelasan: "Kecepatan RAM yang tertera umumnya baru tercapai setelah profil XMP/EXPO diaktifkan di BIOS."
    },
    {
      judul: "Performa RAM terasa kurang",
      gejala: "Dua keping RAM terpasang, tetapi sistem hanya berjalan dalam mode single-channel.",
      pilihan: ["Kedua RAM tidak berada di slot yang dianjurkan untuk dual-channel", "SSD memakai PCIe 4.0", "Kipas casing terlalu banyak", "Kabel monitor DisplayPort"],
      penjelasan: "Dual-channel membutuhkan RAM di slot yang tepat, umumnya slot ke-2 dan ke-4 dari CPU. Cek manual motherboard."
    },
    {
      judul: "Suhu CPU 90°C saat idle",
      gejala: "Baru dirakit, CPU langsung sangat panas padahal belum dipakai berat.",
      pilihan: ["Pelindung plastik di dasar pendingin belum dilepas atau mounting kurang rapat", "RAM terlalu cepat", "Kartu grafis terlalu kecil", "BIOS terlalu baru"],
      penjelasan: "Sisa plastik pelindung atau mounting yang kendur menghambat perpindahan panas dari CPU ke pendingin."
    },
    {
      judul: "Tombol power casing tidak berfungsi",
      foto: "smk11-esai2-kabel-panel-depan-casing",
      gejala: "PC menyala jika dua pin power switch di motherboard dikorsletkan dengan obeng, tetapi tombol casing tidak bekerja.",
      pilihan: ["Kabel front panel (PWR SW) belum dipasang ke header yang benar", "Pasta termal kadaluarsa", "SSD NVMe rusak", "Kartu grafis salah slot"],
      penjelasan: "Kabel power switch dari casing harus dicolok ke pin PWR_SW pada header Front Panel sesuai diagram di manual."
    },
    {
      judul: "Kartu grafis tidak terdeteksi penuh",
      gejala: "GPU terpasang, tetapi performanya sangat rendah dan terbaca bandwidth kecil.",
      pilihan: ["GPU belum terpasang penuh atau berada di slot PCIe yang salah", "Pasta termal terlalu banyak di SSD", "Casing tanpa kipas depan", "RAM dipasang terbalik"],
      penjelasan: "GPU harus dipasang penuh di slot PCIe x16 utama sampai klipnya mengunci."
    }
  ],
  smk: [
    {
      judul: "Jam BIOS selalu kembali ke tahun lama",
      foto: "smk12-pg6-baterai-cr2032-motherboard",
      gejala: "Setiap kali kabel listrik dicabut, tanggal sistem dan pengaturan BIOS selalu reset ke bawaan pabrik.",
      pilihan: ["Baterai CMOS (CR2032) di motherboard sudah lemah atau habis", "SSD NVMe hampir penuh", "Kabel HDMI kurang panjang", "Thermal paste perlu ditambah"],
      penjelasan: "Baterai koin CR2032 menjaga memori CMOS tetap menyimpan jam RTC dan konfigurasi BIOS saat listrik mati."
    },
    {
      judul: "Muncul layar biru (BSOD) setelah ganti komponen",
      foto: "smk12-pg2-tangkapan-layar-bsod-windows",
      gejala: "PC berhasil masuk Windows beberapa menit lalu tiba-tiba menampilkan Blue Screen of Death dan restart.",
      pilihan: ["Driver belum kompatibel atau modul RAM bermasalah/longgar", "Casing terlalu besar", "Kabel power terlalu pendek", "Lampu LED casing mati"],
      penjelasan: "BSOD pasca-perakitan umumnya dipicu oleh konflik driver chipset/GPU atau modul RAM yang belum terpasang sempurna/tidak stabil."
    },
    {
      judul: "Thermal throttling setelah 2 tahun pemakaian",
      foto: "smk12-pg10-thermal-paste-lama-kering",
      gejala: "Performa PC bengkel menurun drastis saat beban kerja tinggi dan kipas berputar maksimal terus-menerus.",
      pilihan: ["Thermal paste sudah mengering dan sirip heatsink tertutup debu", "Baterai CMOS terbalik", "Kabel LAN tidak terpasang", "Resolusi monitor terlalu rendah"],
      penjelasan: "Perawatan preventif berkala meliputi pembersihan debu heatsink/kipas dan penggantian pasta termal yang telah mengering."
    },
    {
      judul: "Tombol Reset dan lampu HDD LED tidak menyala",
      foto: "smk11-pg2-header-panel-depan-motherboard",
      gejala: "Tombol Power berfungsi normal, tetapi lampu indikator aktivitas storage tidak berkedip sama sekali.",
      pilihan: ["Polaritas pin (+ / -) kabel HDD_LED di header F_PANEL terbalik", "PSU terlalu besar dayanya", "RAM menggunakan dual-channel", "Slot PCIe kosong"],
      penjelasan: "Kabel LED memiliki kutub positif dan negatif. Jika terpasang terbalik di header Front Panel, LED tidak akan menyala."
    },
    {
      judul: "PC tidak bisa masuk OS pasca-rakit",
      foto: "smk11-pg7-layar-hitam-pesan-no",
      gejala: "Layar menampilkan pesan 'Reboot and Select proper Boot device' setelah seluruh komponen dirakit.",
      pilihan: ["Urutan Boot Priority di BIOS salah atau SSD belum terinstal OS", "Kipas exhaust belum dipasang", "Obeng magnetik tidak digunakan", "Gelang ESD belum dilepas"],
      penjelasan: "Cek deteksi drive di BIOS/UEFI, pastikan kabel SATA/slot M.2 rapat, atur Boot Priority, lalu lakukan instalasi sistem operasi."
    },
    {
      judul: "Kabel berantakan dan suhu casing tinggi",
      foto: "smk12-esai3-bagian-dalam-pc-kabel",
      gejala: "Semua kipas menyala, tetapi suhu GPU dan chipset meningkat 10°C lebih tinggi dari standar uji.",
      pilihan: ["Manajemen kabel buruk menghalangi jalur airflow intake-exhaust", "Wallpaper desktop terlalu cerah", "Ukuran SSD terlalu kecil", "Jumlah port USB kurang"],
      penjelasan: "Standar perakitan TKJ mewajibkan routing kabel di balik tray motherboard dan arah kipas depan (intake) ke belakang/atas (exhaust)."
    },
    {
      judul: "Tegangan rail 12V PSU drop saat diuji",
      foto: "smk12-materi1-bagian-bagian-dicek-psu",
      gejala: "Pengukuran dengan PSU tester/multimeter menunjukkan tegangan rail +12V turun jauh di bawah toleransi 5%.",
      pilihan: ["Unit PSU mengalami degradasi dan harus diganti demi keamanan komponen", "Monitor perlu dikalibrasi", "Mouse optik rusak", "Driver audio belum diinstal"],
      penjelasan: "Standar ATX membatasi toleransi tegangan rail +12V sebesar ±5% (11,4V–12,6V). Di luar rentang ini berisiko merusak motherboard & storage."
    },
    {
      judul: "Kipas menyala tapi Debug LED DRAM menyala terus",
      foto: "smk11-pg10-motherboard-4-slot-ram",
      gejala: "Motherboard berhenti di fase POST dengan lampu indikator DRAM menyala kuning/merah dan layar gelap.",
      pilihan: ["Modul RAM belum terpasang penuh, kotor, atau tidak di slot A2/B2", "Kabel audio depan terlepas", "Thermal paste terlalu tipis", "Casing tidak memiliki jendela kaca"],
      penjelasan: "Matikan daya, lepas RAM, bersihkan pin kontak dengan hati-hati, lalu pasang ulang satu keping dulu di slot utama sesuai manual motherboard."
    }
  ]
};
