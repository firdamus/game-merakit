// tools/generate_svgs.cjs
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'assets', 'images');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Template SVG bernuansa teknologi cyberpunk / hardware blueprint
function createSvg(title, iconType, subtitle = 'KOMPONEN HARDWARE PC') {
  let iconSvg = '';
  switch (iconType) {
    case 'cpu':
      iconSvg = `
        <rect x="130" y="70" width="140" height="140" rx="14" fill="#3a2394" stroke="#38d5ff" stroke-width="4"/>
        <rect x="155" y="95" width="90" height="90" rx="8" fill="#4a2fb8" stroke="#38d5ff" stroke-width="2"/>
        <text x="200" y="145" fill="#38d5ff" font-size="20" font-weight="bold" text-anchor="middle" font-family="sans-serif">CPU</text>
        <polygon points="135,75 150,75 135,90" fill="#ffd166"/>
        <line x1="110" y1="90" x2="130" y2="90" stroke="#38d5ff" stroke-width="3"/>
        <line x1="110" y1="120" x2="130" y2="120" stroke="#38d5ff" stroke-width="3"/>
        <line x1="110" y1="150" x2="130" y2="150" stroke="#38d5ff" stroke-width="3"/>
        <line x1="110" y1="180" x2="130" y2="180" stroke="#38d5ff" stroke-width="3"/>
        <line x1="270" y1="90" x2="290" y2="90" stroke="#38d5ff" stroke-width="3"/>
        <line x1="270" y1="120" x2="290" y2="120" stroke="#38d5ff" stroke-width="3"/>
        <line x1="270" y1="150" x2="290" y2="150" stroke="#38d5ff" stroke-width="3"/>
        <line x1="270" y1="180" x2="290" y2="180" stroke="#38d5ff" stroke-width="3"/>
      `;
      break;
    case 'ram':
      iconSvg = `
        <rect x="80" y="110" width="240" height="60" rx="6" fill="#3a2394" stroke="#10b981" stroke-width="3"/>
        <rect x="100" y="125" width="25" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="140" y="125" width="25" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="180" y="125" width="25" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="235" y="125" width="25" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="275" y="125" width="25" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <!-- Notch -->
        <rect x="215" y="160" width="10" height="12" fill="#2a1675"/>
        <line x1="90" y1="170" x2="215" y2="170" stroke="#ffd166" stroke-width="4"/>
        <line x1="225" y1="170" x2="310" y2="170" stroke="#ffd166" stroke-width="4"/>
      `;
      break;
    case 'gpu':
      iconSvg = `
        <rect x="70" y="90" width="260" height="100" rx="10" fill="#3a2394" stroke="#a855f7" stroke-width="3"/>
        <circle cx="140" cy="140" r="32" fill="#4a2fb8" stroke="#a855f7" stroke-width="2"/>
        <circle cx="260" cy="140" r="32" fill="#4a2fb8" stroke="#a855f7" stroke-width="2"/>
        <path d="M140,115 L140,165 M115,140 L165,140" stroke="#38d5ff" stroke-width="2"/>
        <path d="M260,115 L260,165 M235,140 L285,140" stroke="#38d5ff" stroke-width="2"/>
        <!-- PCIe Gold Finger -->
        <rect x="100" y="190" width="140" height="10" fill="#ffd166" rx="2"/>
      `;
      break;
    case 'motherboard':
      iconSvg = `
        <rect x="80" y="60" width="240" height="160" rx="8" fill="#0a192f" stroke="#38d5ff" stroke-width="3"/>
        <rect x="110" y="80" width="55" height="55" fill="#112240" stroke="#38d5ff" stroke-width="2"/>
        <rect x="180" y="80" width="12" height="70" fill="#10b981" rx="2"/>
        <rect x="200" y="80" width="12" height="70" fill="#10b981" rx="2"/>
        <rect x="110" y="160" width="120" height="14" fill="#a855f7" rx="2"/>
        <circle cx="280" cy="95" r="14" fill="#ffd166" stroke="#fff" stroke-width="1"/>
      `;
      break;
    case 'ssd':
      iconSvg = `
        <rect x="90" y="115" width="220" height="50" rx="5" fill="#3a2394" stroke="#38d5ff" stroke-width="3"/>
        <rect x="110" y="125" width="40" height="30" fill="#4a2fb8" stroke="#38d5ff" stroke-width="1.5"/>
        <rect x="165" y="125" width="45" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="225" y="125" width="45" height="30" fill="#4a2fb8" stroke="#10b981" stroke-width="1.5"/>
        <rect x="295" y="130" width="12" height="20" fill="#ffd166"/>
      `;
      break;
    case 'psu':
      iconSvg = `
        <rect x="90" y="80" width="220" height="120" rx="8" fill="#3a2394" stroke="#f97316" stroke-width="3"/>
        <circle cx="160" cy="140" r="40" fill="#4a2fb8" stroke="#f97316" stroke-width="2"/>
        <rect x="235" y="105" width="25" height="35" rx="3" fill="#222" stroke="#fff" stroke-width="1"/>
        <text x="247" y="127" fill="#fff" font-size="12" text-anchor="middle" font-family="sans-serif">I/O</text>
        <path d="M280,140 Q310,130 330,160" stroke="#ffd166" stroke-width="4" fill="none"/>
        <path d="M280,145 Q310,140 330,170" stroke="#ff0055" stroke-width="4" fill="none"/>
        <path d="M280,150 Q310,150 330,180" stroke="#38d5ff" stroke-width="4" fill="none"/>
      `;
      break;
    case 'tool':
    default:
      iconSvg = `
        <circle cx="200" cy="140" r="65" fill="#3a2394" stroke="#38d5ff" stroke-width="3"/>
        <path d="M170,110 L230,170 M170,170 L230,110" stroke="#38d5ff" stroke-width="6" stroke-linecap="round"/>
        <circle cx="200" cy="140" r="18" fill="#38d5ff"/>
      `;
      break;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a1675"/>
      <stop offset="100%" stop-color="#3a2394"/>
    </linearGradient>
    <pattern id="circuitGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(56, 213, 255, 0.08)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Latar Belakang -->
  <rect width="400" height="280" rx="12" fill="url(#bgGrad)"/>
  <rect width="400" height="280" rx="12" fill="url(#circuitGrid)"/>

  <!-- Border Luar Bersinar -->
  <rect x="6" y="6" width="388" height="268" rx="10" fill="none" stroke="rgba(56, 213, 255, 0.3)" stroke-width="1.5"/>

  <!-- Ikon Komponen -->
  ${iconSvg}

  <!-- Banner Teks Informasi -->
  <rect x="20" y="222" width="360" height="46" rx="6" fill="rgba(58, 35, 148, 0.85)" stroke="rgba(56, 213, 255, 0.25)" stroke-width="1"/>
  <text x="200" y="242" fill="#38d5ff" font-size="13" font-weight="bold" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">${title}</text>
  <text x="200" y="258" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">${subtitle}</text>
</svg>
`;
}

const fileList = [
  // SMP Alat & Bahan
  { name: 'alat_obeng_plus.svg', title: 'Obeng Plus Magnetik PH2', type: 'tool', sub: 'ALAT PERAKITAN PC' },
  { name: 'alat_gelang_antistatis.svg', title: 'Gelang Antistatis (ESD)', type: 'tool', sub: 'PERLINDUNGAN STATIS' },
  { name: 'alat_pengikat_kabel.svg', title: 'Pengikat Kabel (Zip Ties)', type: 'tool', sub: 'MANAJEMEN KABEL' },
  { name: 'alat_pinset.svg', title: 'Pinset Presisi Komponen', type: 'tool', sub: 'ALAT BANTU SEKRUP' },
  { name: 'alat_tang_pemotong.svg', title: 'Tang Pemotong Kabel', type: 'tool', sub: 'ALAT PERAPI KABEL' },
  { name: 'alat_obeng_presisi.svg', title: 'Obeng Presisi PH1 / PH2', type: 'tool', sub: 'OBENG MAGNETIK VANADIUM' },
  { name: 'alat_esd_mat.svg', title: 'Alas Meja ESD & Grounding', type: 'tool', sub: 'AREA KERJA STERIL STATIS' },
  { name: 'alat_multimeter.svg', title: 'Multimeter & PSU Tester', type: 'tool', sub: 'PENGUKURAN TEGANGAN DC' },
  { name: 'alat_pembersih_pasta.svg', title: 'Pembersih IPA & Thermal Spatula', type: 'tool', sub: 'DE-GREASING CORE DIE' },
  { name: 'alat_cable_management.svg', title: 'Velcro Straps & Flush Cutter', type: 'tool', sub: 'ROUTING KABEL CASING' },

  // Bahan Komponen
  { name: 'bahan_cpu.svg', title: 'Central Processing Unit (CPU)', type: 'cpu', sub: 'OTAK PEMROSES DATA' },
  { name: 'bahan_motherboard.svg', title: 'Motherboard Papan Induk', type: 'motherboard', sub: 'PAPAN SIRKUIT UTAMA' },
  { name: 'bahan_ram.svg', title: 'Memori RAM Komputer', type: 'ram', sub: 'PENYIMPANAN SEMENTARA CEPAT' },
  { name: 'bahan_ssd.svg', title: 'Penyimpanan SSD High Speed', type: 'ssd', sub: 'SOLID STATE DRIVE' },
  { name: 'bahan_psu.svg', title: 'Power Supply Unit (PSU)', type: 'psu', sub: 'PENYUPLAI DAYA LISTRIK PC' },
  { name: 'bahan_casing.svg', title: 'Casing PC & Airflow Fan', type: 'tool', sub: 'RANGKA DAN PENDINGINAN' },
  { name: 'bahan_thermal_paste.svg', title: 'Pasta Termal Non-Konduktif', type: 'tool', sub: 'PENGHANTAR PANAS IHS' },
  { name: 'bahan_cpu_modern.svg', title: 'CPU Multi-Core Modern', type: 'cpu', sub: 'LGA1700 / AMD AM5' },
  { name: 'bahan_motherboard_vrm.svg', title: 'Motherboard VRM Heatsink', type: 'motherboard', sub: 'CHIPSET & MULTI-PHASE VRM' },
  { name: 'bahan_ram_ddr5.svg', title: 'RAM DDR5 Dual-Channel', type: 'ram', sub: 'HIGH-BANDWIDTH MEMORY' },
  { name: 'bahan_ssd_nvme.svg', title: 'SSD M.2 NVMe PCIe 4.0/5.0', type: 'ssd', sub: 'DIRECT PCIE CONTROLLER' },
  { name: 'bahan_gpu_dedicated.svg', title: 'Kartu Grafis Diskrit (GPU)', type: 'gpu', sub: 'DEDICATED GDDR6 VRAM' },
  { name: 'bahan_psu_modular.svg', title: 'PSU Modular 80 Plus Gold', type: 'psu', sub: 'ACTIVE PFC & DC-TO-DC' },
  { name: 'bahan_aio_cooler.svg', title: 'AIO Liquid Cooler 240/360', type: 'tool', sub: 'SISTEM RADIATOR CAIRAN' },

  // Langkah Perakitan
  { name: 'langkah_1_persiapan.svg', title: 'Langkah 1: Persiapan & ESD', type: 'tool', sub: 'STERILISASI LISTRIK STATIS' },
  { name: 'langkah_2_pasang_cpu.svg', title: 'Langkah 2: Pemasangan CPU', type: 'cpu', sub: 'PENYELARASAN SEGITIGA EMAS' },
  { name: 'langkah_3_pasang_ram.svg', title: 'Langkah 3: Memasang RAM', type: 'ram', sub: 'KLIP PENGUNCI OTOMATIS' },
  { name: 'langkah_4_pasang_ssd.svg', title: 'Langkah 4: Memasang SSD M.2', type: 'ssd', sub: 'SUDUT 30 DERAJAT & BAUT M.2' },
  { name: 'langkah_5_pasang_mobo.svg', title: 'Langkah 5: Motherboard di Casing', type: 'motherboard', sub: 'STANDOFF & I/O SHIELD' },
  { name: 'langkah_6_kabel_daya.svg', title: 'Langkah 6: Pengkabelan Daya', type: 'psu', sub: 'ATX 24-PIN & EPS 8-PIN' },
  { name: 'langkah_7_uji_nyala.svg', title: 'Langkah 7: First POST Test', type: 'tool', sub: 'INDIKATOR DISPLAY & BIOS' },
  { name: 'langkah_sma_1_kalkulasi.svg', title: 'Kalkulasi TDP & Kompatibilitas', type: 'psu', sub: 'POWER DRAW & MARGIN 30%' },
  { name: 'langkah_sma_2_cpu_install.svg', title: 'Instalasi CPU & NVMe Heatsink', type: 'cpu', sub: 'PELEPASAN PLASTIK PAD' },
  { name: 'langkah_sma_3_ram_dual.svg', title: 'Topologi RAM Slot A2 & B2', type: 'ram', sub: 'DAISY-CHAIN OPTIMAL' },
  { name: 'langkah_sma_4_thermal_paste.svg', title: 'Aplikasi Pasta Cross-Pattern', type: 'tool', sub: 'MOUNTING COOLER BERTAHAP' },
  { name: 'langkah_sma_5_standoff_psu.svg', title: 'Standoff Form Factor ATX', type: 'motherboard', sub: 'ISOLASI GROUND SIKRUIT' },
  { name: 'langkah_sma_6_gpu_frontpanel.svg', title: 'PCIe x16 & Front Panel Header', type: 'gpu', sub: 'DEDICATED POWER CONNECTOR' },
  { name: 'langkah_sma_7_uefi_bios.svg', title: 'UEFI Tuning & Debug LEDs', type: 'tool', sub: 'XMP/EXPO & BOOT ORDER' },

  // Soal Bergambar
  { name: 'soal_cpu.svg', title: 'Prosesor Inti Komputer', type: 'cpu', sub: 'CENTRAL PROCESSING UNIT' },
  { name: 'soal_gelang.svg', title: 'Gelang Pengaman Antistatis', type: 'tool', sub: 'ANTI-STATIC WRIST STRAP' },
  { name: 'soal_kabel_24pin.svg', title: 'Konektor Daya ATX 24-Pin', type: 'psu', sub: 'MAIN MOTHERBOARD POWER' },
  { name: 'soal_front_panel.svg', title: 'Header Tombol Power SW', type: 'tool', sub: 'FRONT PANEL I/O SWITCH' },
  { name: 'soal_lga_pga.svg', title: 'Komparasi Soket LGA vs PGA', type: 'cpu', sub: 'LAND GRID VS PIN GRID' },
  { name: 'soal_debug_led.svg', title: 'Lampu Diagnostic Debug LED', type: 'motherboard', sub: 'CPU - DRAM - VGA - BOOT' },
  { name: 'soal_airflow_casing.svg', title: 'Diagram Positive Airflow', type: 'tool', sub: 'INTAKE VS EXHAUST FILTER' }
];

fileList.forEach(item => {
  const filePath = path.join(targetDir, item.name);
  const content = createSvg(item.title, item.type, item.sub);
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log(`Berhasil membuat ${fileList.length} berkas SVG aset lokal di ${targetDir}`);
