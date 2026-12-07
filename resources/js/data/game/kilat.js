// src/data/game/kilat.js
// Pernyataan untuk game "Kilat Benar/Salah". b = true (benar) / false (salah).

export const KILAT = {
  smp: [
    { p: "RAM menyimpan data secara permanen walau komputer dimatikan.", b: false, j: "RAM bersifat sementara. Data hilang saat listrik mati." },
    { p: "Gelang antistatis mencegah listrik statis merusak komponen.", b: true, j: "Gelang ESD menyalurkan listrik statis dari tubuh ke tempat aman." },
    { p: "CPU sering disebut otak komputer.", b: true, j: "CPU memproses instruksi dan perhitungan." },
    { p: "PSU berfungsi menyimpan file dan dokumen.", b: false, j: "PSU memasok daya listrik. File disimpan di SSD atau HDD." },
    { p: "Merakit PC sebaiknya dilakukan saat kabel listrik masih tersambung.", b: false, j: "Cabut kabel listrik agar aman dari sengatan dan korsleting." },
    { p: "Pasta termal membantu memindahkan panas dari CPU ke pendingin.", b: true, j: "Pasta mengisi celah kecil agar panas berpindah lebih baik." },
    { p: "Obeng magnetik dapat membantu menahan baut kecil.", b: true, j: "Magnet menahan baut sehingga tidak mudah jatuh." },
    { p: "SSD umumnya lebih cepat daripada harddisk biasa (HDD).", b: true, j: "SSD tanpa bagian berputar sehingga akses datanya lebih cepat." },
    { p: "RAM boleh dipasang di soket CPU karena bentuknya mirip.", b: false, j: "RAM dipasang di slot memanjang, bukan di soket CPU." },
    { p: "Motherboard menghubungkan semua komponen utama PC.", b: true, j: "Motherboard adalah papan induk tempat komponen dipasang." },
    { p: "Menyentuh pin soket CPU dengan tangan itu aman.", b: false, j: "Pin sangat rapuh dan bisa bengkok atau terkena listrik statis." },
    { p: "Pengikat kabel membuat kabel lebih rapi dan udara lebih lancar.", b: true, j: "Kabel rapi tidak menghalangi aliran udara." },
    { p: "Kipas casing tidak berpengaruh pada suhu komputer.", b: false, j: "Kipas casing mengalirkan udara sehingga suhu lebih rendah." },
    { p: "Uji nyala pertama dilakukan setelah semua komponen terpasang.", b: true, j: "Uji nyala (POST) memastikan perakitan berhasil." },
    { p: "Casing berfungsi sebagai pelindung dan tempat memasang komponen.", b: true, j: "Casing melindungi komponen dan mengatur aliran udara." },
    { p: "Kabel monitor harus dicolok ke motherboard walau ada kartu grafis terpisah.", b: false, j: "Jika ada kartu grafis terpisah, colok monitor ke kartu grafis." }
  ],
  sma: [
    { p: "Mode dual-channel membutuhkan minimal dua keping RAM.", b: true, j: "Dual-channel memakai dua jalur memori sekaligus." },
    { p: "TDP menunjukkan perkiraan panas yang harus dibuang pendingin.", b: true, j: "TDP membantu memilih pendingin dan menghitung kebutuhan daya." },
    { p: "Sertifikasi 80 Plus menunjukkan kekuatan watt PSU.", b: false, j: "80 Plus menunjukkan efisiensi, bukan besar watt." },
    { p: "Profil XMP/EXPO aktif otomatis tanpa pengaturan di BIOS.", b: false, j: "Umumnya XMP/EXPO harus diaktifkan manual di UEFI/BIOS." },
    { p: "CPU Intel LGA dan AMD AM5 dapat saling bertukar soket.", b: false, j: "Soket berbeda dan tidak kompatibel satu sama lain." },
    { p: "SSD NVMe M.2 PCIe umumnya lebih cepat daripada SSD SATA.", b: true, j: "NVMe memakai jalur PCIe yang bandwidth-nya jauh lebih besar." },
    { p: "Kartu grafis berdaya besar biasanya butuh kabel daya PCIe tambahan.", b: true, j: "Slot PCIe saja tidak cukup untuk GPU berdaya besar." },
    { p: "Pasta termal sebaiknya dioleskan setebal mungkin.", b: false, j: "Cukup tipis dan merata. Terlalu tebal justru menghambat panas." },
    { p: "Standoff dipasang sesuai lubang form factor (ATX, mATX, ITX).", b: true, j: "Standoff yang salah posisi bisa menyebabkan korsleting." },
    { p: "Kabel EPS 8-pin memberi daya khusus ke CPU.", b: true, j: "EPS (CPU power) dicolok ke konektor dekat soket CPU." },
    { p: "RAM DDR5 bisa dipasang di slot DDR4 karena bentuknya sama.", b: false, j: "Posisi takiknya berbeda sehingga tidak kompatibel." },
    { p: "UEFI/BIOS bisa dipakai melihat suhu dan mengatur urutan boot.", b: true, j: "UEFI/BIOS adalah pengaturan dasar perangkat keras." },
    { p: "Menghitung total daya komponen membantu memilih watt PSU.", b: true, j: "Kalkulasi daya mencegah PSU kekurangan tenaga." },
    { p: "Casing yang baik mengalirkan udara dingin dari depan dan membuang udara panas ke belakang atau atas.", b: true, j: "Aliran udara yang terarah menjaga suhu komponen." },
    { p: "Polaritas kabel LED pada header front panel tidak pernah berpengaruh.", b: false, j: "LED punya polaritas (+/-). Jika terbalik, lampu tidak menyala." },
    { p: "VRM pada motherboard berfungsi mengatur tegangan untuk CPU.", b: true, j: "VRM yang baik membuat suplai daya CPU lebih stabil." }
  ],
  smk: [
    { p: "Prosedur K3LH mewajibkan memutus sumber listrik AC sebelum membuka casing PC.", b: true, j: "Memutus aliran listrik mencegah sengatan dan korsleting komponen." },
    { p: "Toleransi normal rail +12V pada Power Supply ATX adalah sekitar ±5%.", b: true, j: "Rentang aman +12V ATX berada di kisaran 11,4V hingga 12,6V." },
    { p: "Kabel PWR_SW dan RESET_SW sangat sensitif terhadap polaritas positif-negatif.", b: false, j: "Tombol switch hanya menyambung sesaat (momentary), sehingga polaritas tidak berpengaruh—berbeda dengan LED." },
    { p: "Clear CMOS dapat dilakukan dengan melepas baterai CR2032 saat listrik terputus.", b: true, j: "Melepas baterai CMOS atau memakai jumper CLR_CMOS mereset konfigurasi BIOS." },
    { p: "Kode beep panjang berulang pada banyak BIOS biasanya menandakan masalah RAM.", b: true, j: "POST memberi sinyal kode beep saat gagal mendeteksi atau menginisialisasi memori." },
    { p: "Pemasangan baut heatsink CPU sebaiknya dikencangkan penuh satu sisi dulu sebelum sisi lain.", b: false, j: "Kencangkan baut secara menyilang (diagonal) bertahap agar tekanan ke IHS CPU merata." },
    { p: "Gelang antistatis (ESD) cukup dipakai di pergelangan tanpa dijepit ke ground/sasis.", b: false, j: "Klip buaya gelang ESD harus terhubung ke logam sasis/ground agar muatan statis terbuang." },
    { p: "Kipas depan casing umumnya dipasang sebagai intake (menarik udara segar masuk).", b: true, j: "Aliran udara ideal: intake dari depan/bawah, exhaust keluar lewat belakang/atas." },
    { p: "Menyisakan standoff berlebih yang tidak sejajar lubang baut motherboard itu aman.", b: false, j: "Standoff ekstra dapat menyentuh jalur tembaga di belakang PCB dan memicu korsleting." },
    { p: "Driver chipset dan GPU sebaiknya diinstal setelah sistem operasi terpasang.", b: true, j: "Driver memastikan OS mengenali seluruh fitur dan performa perangkat keras." },
    { p: "Perawatan preventif meliputi pembersihan debu berkala dan pengecekan suhu komponen.", b: true, j: "Perawatan preventif mencegah overheating dan memperpanjang usia perangkat." },
    { p: "Isopropyl alcohol (IPA) kadar tinggi aman untuk membersihkan sisa pasta termal lama.", b: true, j: "IPA cepat menguap dan tidak meninggalkan residu konduktif pada permukaan logam." },
    { p: "Uji benchmark dan stress test dilakukan untuk memastikan stabilitas dan suhu hasil rakitan.", b: true, j: "Pengujian beban membantu mendeteksi throttling atau ketidakstabilan sebelum serah terima." },
    { p: "Kabel EPS 8-pin CPU boleh ditukar paksa dengan kabel PCIe 8-pin GPU.", b: false, j: "Susunan pin tegangan (+12V dan GND) keduanya berbeda dan dapat membakar komponen." },
    { p: "Laporan dokumentasi perakitan TKJ mencakup spesifikasi komponen dan hasil pengujian POST.", b: true, j: "Dokumentasi memudahkan pelacakan garansi, audit inventaris, dan perawatan lanjutan." },
    { p: "Baterai CMOS yang habis menyebabkan seluruh data di SSD ikut terhapus permanen.", b: false, j: "Baterai CMOS hanya menyimpan jam sistem dan setelan BIOS, bukan data di SSD." }
  ]
};
