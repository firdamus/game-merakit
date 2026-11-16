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
  ]
};
