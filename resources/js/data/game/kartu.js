// src/data/game/kartu.js
// Pasangan kartu: istilah (t) dan fungsinya (f). Teks fungsi dibuat singkat agar muat di kartu HP.

export const KARTU = {
  smp: [
    { t: "CPU", f: "Otak komputer", foto: "game-cpu" },
    { t: "RAM", f: "Memori sementara", foto: "game-ram" },
    { t: "SSD", f: "Simpan data cepat", foto: "game-ssd-m2" },
    { t: "PSU", f: "Pemasok listrik", foto: "game-psu" },
    { t: "Motherboard", f: "Papan induk", foto: "game-motherboard" },
    { t: "Casing", f: "Rumah pelindung PC", foto: "game-casing" },
    { t: "Pasta Termal", f: "Hantar panas CPU", foto: "game-pasta-termal" },
    { t: "Gelang ESD", f: "Cegah listrik statis" },
    { t: "Obeng Plus", f: "Kencangkan baut" },
    { t: "Kipas CPU", f: "Dinginkan prosesor", foto: "game-pendingin-udara" }
  ],
  sma: [
    { t: "GPU", f: "Pemroses grafis", foto: "game-gpu" },
    { t: "VRM", f: "Atur tegangan CPU" },
    { t: "NVMe", f: "SSD jalur PCIe", foto: "game-ssd-m2" },
    { t: "XMP / EXPO", f: "Profil kecepatan RAM" },
    { t: "Dual-Channel", f: "Dua jalur memori" },
    { t: "TDP", f: "Perkiraan panas CPU" },
    { t: "80 Plus", f: "Efisiensi PSU" },
    { t: "UEFI / BIOS", f: "Pengaturan dasar PC" },
    { t: "AIO", f: "Pendingin cairan" },
    { t: "Front Panel", f: "Tombol & USB depan" },
    { t: "Standoff", f: "Ganjal motherboard", foto: "game-standoff" },
    { t: "EPS 8-pin", f: "Daya khusus CPU", foto: "game-kabel-eps-8pin" }
  ],
  smk: [
    { t: "K3LH & ESD", f: "Standar aman bengkel" },
    { t: "POST", f: "Uji komponen saat nyala" },
    { t: "Kode Beep", f: "Sinyal bunyi error BIOS" },
    { t: "Baterai CMOS", f: "Simpan waktu & BIOS" },
    { t: "F_PANEL", f: "Header tombol casing" },
    { t: "Multimeter", f: "Ukur tegangan rail PSU" },
    { t: "Standoff", f: "Cegah korslet PCB", foto: "game-standoff" },
    { t: "PCIe Power", f: "Daya tambahan GPU", foto: "game-konektor-pcie-power" },
    { t: "NVMe M.2", f: "SSD jalur PCIe cepat", foto: "game-ssd-m2" },
    { t: "Airflow", f: "Sirkulasi intake-exhaust" },
    { t: "Driver", f: "Penghubung OS & hardware" },
    { t: "Benchmark", f: "Uji performa & suhu PC" }
  ]
};
