// src/data/game/rakit.js
// Data game "Rakit PC Virtual".
// slot.terima  : jenis komponen yang boleh dipasang di slot itu
// slot.butuh   : id slot lain yang harus terisi lebih dulu (urutan perakitan)
// slot.ideal   : false = slot cocok jenisnya tetapi bukan posisi yang dianjurkan
// komponen.tempat : petunjuk singkat tempat pemasangan yang benar

export const RAKIT = {
  smp: {
    judul: "Rakit PC Dasar",
    slot: [
      { id: "cpu", label: "Soket CPU", terima: "cpu" },
      { id: "kipas", label: "Dudukan Pendingin", terima: "pendingin", butuh: ["cpu"], pesanUrut: "Pasang prosesor (CPU) dulu, baru pendinginnya." },
      { id: "ram1", label: "Slot RAM 1", terima: "ram" },
      { id: "ram2", label: "Slot RAM 2", terima: "ram" },
      { id: "ssd", label: "Slot M.2 (SSD)", terima: "ssd" },
      { id: "daya", label: "Konektor Daya 24-pin", terima: "daya" }
    ],
    komponen: [
      { id: "k-cpu", tipe: "cpu", nama: "Prosesor (CPU)", ikon: "cpu", foto: "game-cpu", tempat: "CPU dipasang di soket persegi tepat di tengah motherboard." },
      { id: "k-pend", tipe: "pendingin", nama: "Kipas Pendingin CPU", ikon: "kipas", foto: "game-pendingin-udara", tempat: "Pendingin dipasang di atas CPU setelah CPU terpasang." },
      { id: "k-ram1", tipe: "ram", nama: "RAM 1", ikon: "ram", foto: "game-ram", tempat: "RAM dipasang di slot panjang di samping CPU." },
      { id: "k-ram2", tipe: "ram", nama: "RAM 2", ikon: "ram", foto: "game-ram", tempat: "RAM dipasang di slot panjang di samping CPU." },
      { id: "k-ssd", tipe: "ssd", nama: "SSD M.2", ikon: "ssd", foto: "game-ssd-m2", tempat: "SSD M.2 dipasang miring ke slot kecil bertanda M.2." },
      { id: "k-daya", tipe: "daya", nama: "Kabel Daya 24-pin", ikon: "psu", foto: "game-kabel-24pin", tempat: "Kabel 24-pin dari PSU dicolok ke konektor lebar di tepi motherboard." }
    ]
  },
  sma: {
    judul: "Rakit PC Lengkap",
    slot: [
      { id: "cpu", label: "Soket CPU", terima: "cpu" },
      { id: "pasta", label: "Permukaan CPU (olesan pasta)", terima: "pasta", butuh: ["cpu"], pesanUrut: "Pasang CPU dulu, baru oleskan pasta termal di atasnya." },
      { id: "kipas", label: "Dudukan Pendingin", terima: "pendingin", butuh: ["cpu", "pasta"], pesanUrut: "Urutannya: CPU, pasta termal, lalu pendingin." },
      { id: "dimm1", label: "DIMM 1", terima: "ram", ideal: false, pesanTidakIdeal: "Untuk 2 keping RAM (dual-channel), umumnya pakai slot ke-2 dan ke-4 dari CPU. Cek manual motherboard." },
      { id: "dimm2", label: "DIMM 2", terima: "ram" },
      { id: "dimm3", label: "DIMM 3", terima: "ram", ideal: false, pesanTidakIdeal: "Untuk 2 keping RAM (dual-channel), umumnya pakai slot ke-2 dan ke-4 dari CPU. Cek manual motherboard." },
      { id: "dimm4", label: "DIMM 4", terima: "ram" },
      { id: "m2", label: "Slot M.2 (NVMe)", terima: "ssd" },
      { id: "pcie", label: "Slot PCIe x16", terima: "gpu" },
      { id: "eps", label: "Konektor CPU 8-pin (EPS)", terima: "eps" },
      { id: "daya", label: "Konektor Daya 24-pin", terima: "daya" }
    ],
    komponen: [
      { id: "k-cpu", tipe: "cpu", nama: "CPU Multi-Core", ikon: "cpu", foto: "game-cpu", tempat: "CPU dipasang di soket persegi, cocokkan tanda segitiga di sudutnya." },
      { id: "k-pasta", tipe: "pasta", nama: "Pasta Termal", ikon: "gear", foto: "game-pasta-termal", tempat: "Pasta dioleskan tipis (sebesar biji kacang) di atas CPU." },
      { id: "k-pend", tipe: "pendingin", nama: "Pendingin CPU", ikon: "kipas", foto: "game-pendingin-udara", tempat: "Pendingin dipasang di atas CPU yang sudah diberi pasta termal." },
      { id: "k-ram1", tipe: "ram", nama: "RAM DDR5 #1", ikon: "ram", foto: "game-ram", tempat: "RAM dipasang di slot DIMM panjang di samping CPU." },
      { id: "k-ram2", tipe: "ram", nama: "RAM DDR5 #2", ikon: "ram", foto: "game-ram", tempat: "RAM dipasang di slot DIMM panjang di samping CPU." },
      { id: "k-ssd", tipe: "ssd", nama: "SSD NVMe", ikon: "ssd", foto: "game-ssd-m2", tempat: "SSD NVMe dipasang ke slot M.2 lalu dikunci dengan sekrup kecil." },
      { id: "k-gpu", tipe: "gpu", nama: "Kartu Grafis (GPU)", ikon: "gpu", foto: "game-gpu", tempat: "GPU dipasang di slot PCIe x16 yang panjang, paling dekat dengan CPU." },
      { id: "k-eps", tipe: "eps", nama: "Kabel CPU 8-pin", ikon: "psu", foto: "game-kabel-eps-8pin", tempat: "Kabel 8-pin (EPS) memberi daya khusus ke CPU, colokannya dekat soket CPU." },
      { id: "k-daya", tipe: "daya", nama: "Kabel Daya 24-pin", ikon: "psu", foto: "game-kabel-24pin", tempat: "Kabel 24-pin dari PSU dicolok ke konektor lebar di tepi motherboard." }
    ]
  },
  smk: {
    judul: "Rakit PC Standar Bengkel TKJ",
    slot: [
      { id: "standoff", label: "Dudukan Standoff Casing", terima: "standoff" },
      { id: "cpu", label: "Soket CPU", terima: "cpu", butuh: ["standoff"], pesanUrut: "Pasang standoff casing dulu sesuai form factor agar motherboard tidak korslet." },
      { id: "pasta", label: "Permukaan IHS CPU", terima: "pasta", butuh: ["cpu"], pesanUrut: "Pasang CPU ke soket dulu, baru oleskan pasta termal tipis." },
      { id: "kipas", label: "Mounting Cooler & CPU_FAN", terima: "pendingin", butuh: ["cpu", "pasta"], pesanUrut: "Pasang CPU dan pasta termal dulu sebelum memasang cooler." },
      { id: "dimm1", label: "DIMM A1", terima: "ram", ideal: false, pesanTidakIdeal: "Standar dual-channel 2 keping menggunakan slot A2 & B2 (slot ke-2 dan ke-4 dari CPU)." },
      { id: "dimm2", label: "DIMM A2", terima: "ram" },
      { id: "dimm3", label: "DIMM B1", terima: "ram", ideal: false, pesanTidakIdeal: "Standar dual-channel 2 keping menggunakan slot A2 & B2 (slot ke-2 dan ke-4 dari CPU)." },
      { id: "dimm4", label: "DIMM B2", terima: "ram" },
      { id: "m2", label: "Slot M.2 NVMe", terima: "ssd" },
      { id: "pcie", label: "Slot PCIe x16 Utama", terima: "gpu" },
      { id: "eps", label: "Header ATX_12V (EPS 8-pin)", terima: "eps" },
      { id: "daya", label: "Header ATX 24-pin", terima: "daya" }
    ],
    komponen: [
      { id: "k-standoff", tipe: "standoff", nama: "Standoff Kuningan", ikon: "wrench", foto: "game-standoff", tempat: "Standoff dipasang di tray casing tepat di lubang baut motherboard." },
      { id: "k-cpu", tipe: "cpu", nama: "Prosesor Workstation", ikon: "cpu", foto: "game-cpu", tempat: "Sejajarkan segitiga emas CPU dengan sudut soket tanpa ditekan paksa." },
      { id: "k-pasta", tipe: "pasta", nama: "Thermal Paste", ikon: "shield", foto: "game-pasta-termal", tempat: "Oleskan tipis sebesar biji kacang di tengah permukaan IHS CPU." },
      { id: "k-pend", tipe: "pendingin", nama: "Tower Air Cooler", ikon: "kipas", foto: "game-pendingin-udara", tempat: "Kencangkan baut cooler secara menyilang lalu colok ke header CPU_FAN." },
      { id: "k-ram1", tipe: "ram", nama: "RAM DDR4/5 Kit #1", ikon: "ram", foto: "game-ram", tempat: "Pasang di slot DIMM A2 hingga pengait terkunci berbunyi klik." },
      { id: "k-ram2", tipe: "ram", nama: "RAM DDR4/5 Kit #2", ikon: "ram", foto: "game-ram", tempat: "Pasang di slot DIMM B2 untuk mengaktifkan mode dual-channel." },
      { id: "k-ssd", tipe: "ssd", nama: "SSD M.2 NVMe", ikon: "ssd", foto: "game-ssd-m2", tempat: "Masukkan miring 30 derajat ke slot M.2 lalu kunci dengan baut kecil." },
      { id: "k-gpu", tipe: "gpu", nama: "Kartu Grafis Diskrit", ikon: "gpu", foto: "game-gpu", tempat: "Pasang di slot PCIe x16 paling atas sampai pengunci slot menutup." },
      { id: "k-eps", tipe: "eps", nama: "Kabel EPS 8-pin CPU", ikon: "psu", foto: "game-kabel-eps-8pin", tempat: "Colok ke konektor daya CPU di sudut kiri atas motherboard." },
      { id: "k-daya", tipe: "daya", nama: "Kabel ATX 24-pin", ikon: "psu", foto: "game-kabel-24pin", tempat: "Colok ke konektor daya utama 24-pin di tepi kanan motherboard." }
    ]
  }
};
