// src/data/game/boni.js
// Soal khusus game Boni Run (kotak "?"), per jenjang dan per level (1-5).
// Format tiap soal: [pertanyaan, [pilihan...], nomorJawabanBenar, penjelasan, kelas?]
//  - Pilihan pertama di bawah ini SENGAJA ditulis sebagai jawaban benar; urutan diacak otomatis saat dimainkan.
//  - Kelas (opsional) berupa daftar, misalnya [10, 11]. Kosong = tampil untuk semua kelas pada jenjang itu.
// Selain soal di sini, game juga memakai bank soal kuis (data/soal-*.js) sesuai jenjang dan kelas pemain.

export const BONI = {
  smp: {
    1: [
      ["Alat input yang dipakai untuk mengetik huruf dan angka adalah...", ["Keyboard", "Monitor", "Speaker", "Printer"], 0, "Keyboard adalah perangkat input untuk memasukkan huruf dan angka."],
      ["Bagian komputer yang menampilkan gambar dan tulisan disebut...", ["Monitor", "Mouse", "Keyboard", "Casing"], 0, "Monitor adalah perangkat output visual."],
      ["Perangkat penunjuk yang digerakkan di atas meja disebut...", ["Mouse", "Webcam", "Speaker", "Scanner"], 0, "Mouse menggerakkan penunjuk (kursor) di layar."],
      ["Kotak yang melindungi dan menampung komponen PC disebut...", ["Casing", "Router", "Printer", "Proyektor"], 0, "Casing melindungi dan menjadi tempat pemasangan komponen."]
    ],
    2: [
      ["Singkatan RAM adalah...", ["Random Access Memory", "Read Access Machine", "Rapid Active Module", "Run Any Memory"], 0, "RAM menyimpan data sementara saat komputer bekerja."],
      ["Sebelum memegang komponen PC, sebaiknya kita...", ["Memakai gelang antistatis atau menyentuh logam ber-ground", "Memakai kaos kaki wol", "Membasahi tangan dengan air", "Menyalakan PC dulu"], 0, "Ini membuang listrik statis agar komponen tidak rusak."],
      ["Perangkat penyimpan data permanen adalah...", ["SSD atau HDD", "RAM", "Kipas casing", "PSU"], 0, "SSD/HDD menyimpan data walau komputer dimatikan."],
      ["Fungsi Power Supply Unit (PSU) adalah...", ["Memasok listrik ke komponen", "Menyimpan dokumen", "Menampilkan gambar", "Mendinginkan RAM"], 0, "PSU mengubah listrik dari stopkontak untuk komponen PC."]
    ],
    3: [
      ["Pasta termal dioleskan di antara prosesor dan...", ["Pendingin (heatsink)", "Slot RAM", "Kabel SATA", "Baterai CMOS"], 0, "Pasta membantu memindahkan panas dari prosesor ke pendingin."],
      ["Sebelum PC rakitan dinyalakan pertama kali, kita sebaiknya...", ["Memeriksa ulang semua kabel dan komponen", "Langsung menekan tombol power", "Mencabut RAM", "Melepas pendingin"], 0, "Pengecekan ulang mencegah kerusakan akibat salah pasang."],
      ["Kabel SATA dipakai untuk menghubungkan...", ["SSD atau HDD ke motherboard", "Monitor ke CPU", "Mouse ke keyboard", "Kipas ke casing"], 0, "SATA adalah jalur data untuk penyimpanan."],
      ["Jika PC tidak menyala sama sekali, hal pertama yang diperiksa adalah...", ["Kabel listrik dan saklar PSU", "Ganti monitor", "Instal ulang Windows", "Tambah RAM"], 0, "Mulai dari hal paling sederhana: sumber listrik."],
      ["Kabel yang membawa gambar dan suara digital dari komputer ke monitor atau TV adalah...", ["HDMI", "RJ-45", "SATA", "PS/2"], 0, "HDMI membawa video dan audio digital sekaligus."]
    ],
    4: [
      ["RAM DDR4 dan DDR5 tidak bisa tertukar slotnya karena...", ["Posisi takik (lekukan) berbeda", "Warnanya berbeda", "Ukuran casing berbeda", "Harganya berbeda"], 0, "Takik yang berbeda mencegah salah pasang."],
      ["Pengaturan kipas casing yang baik adalah...", ["Udara dingin masuk dari depan, udara panas keluar belakang atau atas", "Semua kipas menghadap dinding", "Semua kipas dimatikan", "Hanya kipas yang meniup masuk"], 0, "Aliran udara terarah menjaga suhu komponen."],
      ["1 TB (terabyte) kira-kira sama dengan...", ["1.000 GB", "100 GB", "10 GB", "10.000 GB"], 0, "Satu terabyte kira-kira seribu gigabyte."],
      ["Kabel tombol power dan lampu LED casing dicolok ke...", ["Header front panel di motherboard", "Soket CPU", "Slot PCIe", "Port USB belakang"], 0, "Header front panel menerima kabel tombol dan lampu casing."],
      ["Port USB berwarna biru umumnya menandakan...", ["USB 3.0 yang lebih cepat", "Port khusus listrik", "Port jaringan", "Port audio"], 0, "Warna biru biasanya menandai USB 3.x."]
    ],
    5: [
      ["PC menyala tetapi layar kosong, padahal ada kartu grafis terpisah. Kemungkinan penyebabnya...", ["Kabel monitor dicolok ke port motherboard, bukan ke kartu grafis", "RAM terlalu banyak", "Kipas casing berisik", "Mouse rusak"], 0, "Dengan kartu grafis terpisah, monitor dicolok ke kartu grafis."],
      ["Mengapa PSU 500 W kurang cocok untuk PC yang butuh daya total 650 W?", ["Dayanya kurang sehingga PC bisa mati sendiri atau tidak stabil", "PSU akan lebih hemat", "RAM jadi lebih cepat", "Kipas jadi lebih tenang"], 0, "PSU harus lebih besar dari total kebutuhan daya komponen."],
      ["Fungsi baterai CMOS (CR2032) pada motherboard adalah...", ["Menjaga jam dan pengaturan BIOS", "Menyalakan monitor", "Mendinginkan CPU", "Mengisi daya mouse"], 0, "Baterai kecil ini menjaga jam dan pengaturan saat PC mati."],
      ["Bunyi beep berulang saat PC dinyalakan biasanya menandakan...", ["Ada masalah perangkat keras yang terdeteksi saat POST, misalnya RAM", "PC siap dipakai", "Windows sedang update", "Internet lancar"], 0, "Beep adalah kode kesalahan dari tahap POST."]
    ]
  },
  sma: {
    1: [
      ["Konektor 24-pin dari PSU dihubungkan ke...", ["Motherboard", "SSD", "Kartu grafis", "Kipas casing"], 0, "Konektor 24-pin adalah daya utama motherboard."],
      ["Ukuran standar motherboard yang paling umum (berukuran penuh) adalah...", ["ATX", "USB", "SATA", "HDMI"], 0, "ATX adalah form factor standar; ada juga micro-ATX dan Mini-ITX."],
      ["Slot yang umum dipakai kartu grafis modern adalah...", ["PCIe x16", "SATA", "PS/2", "VGA"], 0, "Kartu grafis dipasang di slot PCIe x16."],
      ["1 GB sama dengan kira-kira...", ["1.024 MB", "100 MB", "10 MB", "1 MB"], 0, "Dalam hitungan biner 1 GB = 1.024 MB."]
    ],
    2: [
      ["Mode dual-channel RAM bekerja optimal bila...", ["Dua keping RAM identik dipasang di slot yang sesuai", "Hanya satu keping dipasang", "RAM berbeda generasi dicampur", "RAM tanpa heatsink"], 0, "Dua keping identik memakai dua jalur memori sekaligus."],
      ["TDP prosesor menunjukkan...", ["Perkiraan panas yang harus dibuang pendingin", "Kecepatan internet", "Jumlah port USB", "Kapasitas SSD"], 0, "TDP membantu memilih pendingin yang memadai."],
      ["Fungsi standoff pada casing adalah...", ["Mengangkat motherboard agar tidak menyentuh pelat casing", "Menambah memori", "Mendinginkan GPU", "Menyimpan data"], 0, "Tanpa standoff motherboard bisa korsleting."],
      ["Sertifikasi 80 Plus pada PSU menunjukkan...", ["Efisiensi konversi daya", "Besar daya dalam watt", "Jumlah kabel", "Warna kabel"], 0, "80 Plus menilai efisiensi, bukan besar watt."]
    ],
    3: [
      ["SSD NVMe M.2 lebih cepat daripada SSD SATA karena memakai...", ["Jalur PCIe", "Kabel yang lebih panjang", "Piringan berputar", "Tegangan 12 V langsung"], 0, "Jalur PCIe punya bandwidth jauh lebih besar."],
      ["Kabel EPS 4+4 pin dari PSU dipasang ke...", ["Konektor daya CPU di motherboard", "Kartu grafis", "SSD SATA", "Kipas casing"], 0, "EPS memberi daya khusus untuk CPU."],
      ["Profil XMP/EXPO di UEFI digunakan untuk...", ["Menjalankan RAM pada kecepatan yang diiklankan", "Memperbarui Windows", "Menaikkan voltase PSU", "Mengunci password"], 0, "Tanpa XMP/EXPO, RAM sering berjalan di kecepatan standar."],
      ["Soket prosesor bertipe LGA berarti...", ["Pin kontak ada di soket motherboard", "Pin kontak ada di prosesor", "Tanpa pin sama sekali", "Memakai kabel penghubung"], 0, "Pada LGA, pin ada di soket; pada PGA, pin ada di prosesor."],
      ["Fungsi heatsink pada prosesor adalah...", ["Menyerap dan menyebarkan panas dari prosesor", "Menyimpan data", "Menambah daya", "Menghubungkan RAM"], 0, "Heatsink (dibantu kipas) membuang panas prosesor."]
    ],
    4: [
      ["Cara tepat memilih PSU adalah...", ["Menjumlahkan konsumsi daya komponen lalu menambah cadangan 20 sampai 30 persen", "Memilih yang termurah", "Memilih watt terkecil", "Memilih yang tanpa sertifikat"], 0, "Cadangan daya menjaga PSU tidak bekerja di batas maksimum."],
      ["Bottleneck pada PC berarti...", ["Satu komponen membatasi kinerja komponen lain", "PC mengalami korsleting", "RAM penuh", "Listrik padam"], 0, "Contoh: CPU lemah menahan kinerja kartu grafis kuat."],
      ["Selain slot PCIe, GPU berdaya besar membutuhkan...", ["Kabel daya PCIe 6/8-pin atau 12VHPWR", "Kabel SATA data", "Kabel audio", "Kabel VGA"], 0, "Slot PCIe tidak cukup untuk menyuplai daya GPU besar."],
      ["Memperbarui BIOS/UEFI sebelum memasang CPU generasi baru bertujuan agar...", ["Motherboard mengenali CPU tersebut", "RAM bertambah besar", "Casing lebih dingin", "Layar lebih terang"], 0, "Versi BIOS lama bisa belum mendukung CPU baru."],
      ["Fungsi chipset pada motherboard adalah...", ["Mengatur komunikasi antar komponen dan port", "Menyimpan dokumen pengguna", "Memberi daya ke monitor", "Mendinginkan SSD"], 0, "Chipset menjadi pengatur lalu lintas data antar komponen."]
    ],
    5: [
      ["PC restart sendiri saat game berat. Dugaan paling logis...", ["PSU kurang daya atau suhu CPU/GPU terlalu tinggi", "Mouse rusak", "Kabel LAN longgar", "Keyboard kotor"], 0, "Beban berat mengungkap daya kurang atau pendinginan buruk."],
      ["Mengapa pasta termal tidak boleh terlalu tebal?", ["Lapisan tebal justru menghambat perpindahan panas", "Menambah daya CPU", "Mempercepat RAM", "Merusak PSU"], 0, "Cukup tipis dan merata untuk mengisi celah mikro."],
      ["VRM pada motherboard berfungsi...", ["Mengubah dan menstabilkan tegangan untuk CPU", "Menyimpan BIOS", "Mengatur kipas casing", "Menghubungkan USB"], 0, "VRM yang baik membuat suplai daya CPU stabil."],
      ["RAM 2x8 GB dual-channel dibanding 1x16 GB: perbedaan utamanya...", ["Bandwidth memori lebih besar karena dua jalur", "Kapasitas lebih besar", "Warnanya berbeda", "Tegangan listriknya lebih tinggi"], 0, "Kapasitas sama, tetapi dual-channel memberi lebar jalur dua kali lipat."]
    ]
  },
  smk: {
    1: [
      ["Perangkat pencegah listrik statis saat merakit PC adalah...", ["Gelang antistatis (ESD)", "Sarung tangan wol", "Kain basah", "Magnet"], 0, "Gelang ESD menyalurkan listrik statis ke tempat aman."],
      ["Obeng yang paling umum dipakai merakit PC adalah...", ["Obeng Phillips (+)", "Obeng minus saja", "Palu", "Tang"], 0, "Sebagian besar baut PC berkepala Phillips."],
      ["Penerapan K3 saat merakit PC antara lain...", ["Memastikan PC mati dan kabel listrik dicabut sebelum bekerja", "Bekerja sambil makan", "Memakai alat yang basah", "Menyalakan PC saat memasang RAM"], 0, "Mencabut listrik mencegah sengatan dan korsleting."],
      ["Penyimpanan yang tidak memiliki bagian berputar adalah...", ["SSD", "HDD", "Floppy disk", "CD-ROM"], 0, "SSD memakai memori flash sehingga lebih cepat dan tahan guncangan."]
    ],
    2: [
      ["Pengaturan urutan boot sebelum sistem operasi berjalan dilakukan di...", ["UEFI/BIOS", "Notepad", "Browser", "Antivirus"], 0, "UEFI/BIOS adalah firmware dasar perangkat keras."],
      ["Pemeriksaan perangkat keras awal saat PC dinyalakan disebut...", ["POST", "Ping", "Patch", "Pixel"], 0, "POST (Power-On Self Test) menguji komponen dasar."],
      ["Membagi ruang satu SSD menjadi beberapa bagian disebut...", ["Partisi", "Kompresi", "Sinkronisasi", "Enkripsi"], 0, "Partisi memisahkan ruang penyimpanan secara logis."],
      ["Kabel jaringan LAN memakai konektor...", ["RJ-45", "RJ-11", "HDMI", "SATA"], 0, "RJ-45 adalah konektor standar kabel jaringan Ethernet."]
    ],
    3: [
      ["Instalasi Windows lewat flashdisk memerlukan flashdisk yang dibuat menjadi...", ["Bootable", "Read-only RAM", "Terenkripsi", "Kosong tanpa format"], 0, "Flashdisk bootable berisi berkas instalasi yang bisa di-boot."],
      ["Perbedaan GPT dan MBR yang benar adalah...", ["GPT mendukung disk lebih dari 2 TB dan UEFI", "MBR hanya untuk disk di atas 2 TB", "GPT hanya untuk RAM", "Keduanya sama persis"], 0, "MBR dibatasi sekitar 2 TB; GPT jauh lebih luas."],
      ["RAID 1 dipakai untuk...", ["Mirroring: data disalin identik ke dua disk", "Menggabungkan kapasitas tanpa cadangan", "Mempercepat internet", "Mendinginkan disk"], 0, "Jika satu disk rusak, data tetap ada di disk lainnya."],
      ["Langkah awal troubleshooting PC mati total adalah memeriksa...", ["Sumber listrik, kabel power, dan PSU", "Driver printer", "Wallpaper", "Antivirus"], 0, "Periksa penyebab paling dasar lebih dulu."],
      ["Perintah untuk menguji koneksi ke alamat jaringan tertentu adalah...", ["Ping", "Format", "Defrag", "Zip"], 0, "Ping memeriksa apakah perangkat lain dapat dijangkau."]
    ],
    4: [
      ["PC lambat dan suhu tinggi setelah lama dipakai. Perawatan yang tepat...", ["Membersihkan debu dan mengganti pasta termal", "Mengganti wallpaper", "Mengganti mouse", "Mematikan kipas"], 0, "Debu dan pasta kering membuat pendinginan buruk."],
      ["Alasan memakai UPS pada PC kerja adalah...", ["Melindungi dari mati listrik mendadak dan fluktuasi tegangan", "Mempercepat CPU", "Menambah RAM", "Menyimpan file"], 0, "UPS memberi waktu untuk menyimpan pekerjaan dan mematikan PC dengan aman."],
      ["Fitur Secure Boot pada UEFI berfungsi...", ["Mencegah bootloader tidak tepercaya berjalan saat boot", "Mempercepat unduhan", "Mengatur resolusi layar", "Menambah RAM"], 0, "Secure Boot memverifikasi tanda tangan perangkat lunak boot."],
      ["Pengujian stabilitas CPU/GPU dengan beban tinggi disebut...", ["Stress test", "Ping test", "Unit test", "Spell check"], 0, "Stress test memastikan perakitan dan pendinginan andal."],
      ["Mengapa UEFI/BIOS PC laboratorium sebaiknya diberi password?", ["Mencegah perubahan pengaturan boot oleh orang tidak berwenang", "Agar PC lebih cepat", "Agar RAM bertambah", "Agar hemat listrik"], 0, "Password firmware menjaga pengaturan boot dan keamanan."]
    ],
    5: [
      ["PC berbunyi beep berulang dan layar kosong. Langkah paling tepat...", ["Lepas-pasang ulang RAM, bersihkan kontak, lalu uji satu keping", "Instal ulang Windows", "Ganti keyboard", "Ganti wallpaper"], 0, "Kode beep sering menunjuk RAM; kontak kotor atau longgar umum terjadi."],
      ["Mengapa kapasitor menggembung pada motherboard berbahaya?", ["Tanda kerusakan yang bisa membuat tegangan tidak stabil dan PC mati sendiri", "Tanda performa meningkat", "Hanya masalah tampilan", "Tanda RAM besar"], 0, "Kapasitor menggembung perlu diganti atau board diperbaiki."],
      ["Strategi backup 3-2-1 berarti...", ["3 salinan data, 2 jenis media berbeda, 1 salinan di lokasi lain", "3 disk RAID, 2 PSU, 1 UPS", "3 partisi, 2 OS, 1 BIOS", "3 hari simpan, 2 hari hapus, 1 hari cek"], 0, "Variasi media dan lokasi melindungi data dari berbagai risiko."],
      ["Mengapa RAID 0 tidak disarankan untuk data penting?", ["Tidak ada cadangan: satu disk rusak membuat semua data hilang", "Terlalu lambat", "Tidak bisa dipakai pada SSD", "Butuh tiga disk"], 0, "RAID 0 memecah data ke dua disk tanpa redundansi."]
    ]
  }
};
