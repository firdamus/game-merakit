// resources/js/ui/ilustrasi-game.js
// Ilustrasi visual kaya warna (SVG tajam di semua layar) untuk kartu 6 mini game
// dan 5 bioma peta level Boni Run.

export const ILUSTRASI_GAME = {
  boni: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="bnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
      <linearGradient id="bnHill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4ade80"/>
        <stop offset="100%" stop-color="#16a34a"/>
      </linearGradient>
      <linearGradient id="bnBlock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#bnSky)"/>
    <!-- Awan -->
    <g fill="#ffffff" opacity="0.9">
      <ellipse cx="42" cy="24" rx="20" ry="9"/><ellipse cx="56" cy="22" rx="14" ry="8"/>
      <ellipse cx="195" cy="22" rx="22" ry="9"/><ellipse cx="212" cy="25" rx="14" ry="7"/>
    </g>
    <!-- Bukit jauh & dekat -->
    <path d="M-10 116 Q50 54 115 116 Z" fill="#22c55e" opacity="0.55"/>
    <path d="M120 116 Q190 48 270 116 Z" fill="#15803d" opacity="0.45"/>
    <!-- Tanah & rumput -->
    <rect x="0" y="90" width="260" height="26" fill="#92400e"/>
    <rect x="0" y="85" width="260" height="9" rx="3" fill="url(#bnHill)"/>
    <!-- Kotak ? bercahaya -->
    <g transform="translate(108 26)">
      <rect width="32" height="32" rx="7" fill="url(#bnBlock)" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="5" cy="5" r="1.5" fill="#92400e"/><circle cx="27" cy="5" r="1.5" fill="#92400e"/>
      <circle cx="5" cy="27" r="1.5" fill="#92400e"/><circle cx="27" cy="27" r="1.5" fill="#92400e"/>
      <text x="16" y="23" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="20" fill="#ffffff" stroke="#92400e" stroke-width="1">?</text>
    </g>
    <!-- Koin emas melayang -->
    <g>
      <circle cx="158" cy="36" r="8" fill="#facc15" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="158" cy="36" rx="2.5" ry="4.5" fill="#fef08a"/>
      <circle cx="178" cy="48" r="7" fill="#facc15" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="178" cy="48" rx="2" ry="4" fill="#fef08a"/>
    </g>
    <!-- Karakter Boni melompat -->
    <g transform="translate(64 46)">
      <ellipse cx="14" cy="41" rx="12" ry="3.5" fill="rgba(0,0,0,0.22)"/>
      <rect x="3" y="8" width="22" height="22" rx="7" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
      <rect x="6" y="3" width="16" height="8" rx="4" fill="#ef4444"/>
      <circle cx="11" cy="17" r="2.3" fill="#ffffff"/><circle cx="19" cy="17" r="2.3" fill="#ffffff"/>
      <circle cx="12" cy="17" r="1.1" fill="#0f172a"/><circle cx="20" cy="17" r="1.1" fill="#0f172a"/>
      <path d="M11 23 Q15 26 19 23" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="6" y="29" width="6" height="6" rx="2" fill="#f97316"/>
      <rect x="16" y="29" width="6" height="6" rx="2" fill="#f97316"/>
    </g>
    <!-- Musuh slime & bendera finish -->
    <g transform="translate(182 69)">
      <path d="M2 16 C2 5 26 5 26 16 Z" fill="#a855f7" stroke="#6b21a8" stroke-width="2"/>
      <circle cx="10" cy="12" r="2" fill="#fff"/><circle cx="18" cy="12" r="2" fill="#fff"/>
      <circle cx="10" cy="12" r="1" fill="#1e1b4b"/><circle cx="18" cy="12" r="1" fill="#1e1b4b"/>
    </g>
    <g transform="translate(226 42)">
      <rect x="4" y="0" width="3.5" height="44" rx="1.5" fill="#e2e8f0"/>
      <polygon points="7.5,2 28,11 7.5,20" fill="#ef4444"/>
      <circle cx="5.7" cy="2" r="3" fill="#facc15"/>
    </g>
  </svg>`,

  rakit: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="rkBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f766e"/>
        <stop offset="100%" stop-color="#134e4a"/>
      </linearGradient>
      <linearGradient id="rkCpu" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fb923c"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#rkBg)"/>
    <!-- Jalur sirkuit PCB -->
    <g stroke="#2dd4bf" stroke-width="1.6" opacity="0.38" fill="none">
      <path d="M12 24 H64 L78 38 H115"/><path d="M12 88 H56 L72 72 H108"/>
      <path d="M248 30 H200 L185 45"/><path d="M248 92 H195 L182 78"/>
      <circle cx="64" cy="24" r="3" fill="#2dd4bf"/><circle cx="200" cy="30" r="3" fill="#2dd4bf"/>
    </g>
    <!-- Papan Motherboard -->
    <rect x="34" y="14" width="192" height="88" rx="10" fill="#065f46" stroke="#34d399" stroke-width="2.2"/>
    <!-- Soket CPU & Chip CPU melayang masuk -->
    <rect x="56" y="28" width="52" height="52" rx="6" fill="#022c22" stroke="#fcd34d" stroke-width="2" stroke-dasharray="4 3"/>
    <g transform="translate(65 20) rotate(-6)">
      <rect width="42" height="42" rx="7" fill="url(#rkCpu)" stroke="#fef08a" stroke-width="2"/>
      <rect x="8" y="8" width="26" height="26" rx="4" fill="#9a3412"/>
      <text x="21" y="25" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="11" fill="#fff">CPU</text>
    </g>
    <!-- Slot RAM warna-warni -->
    <g transform="translate(128 24)">
      <rect x="0" y="0" width="11" height="58" rx="3" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/>
      <rect x="17" y="0" width="11" height="58" rx="3" fill="#a78bfa" stroke="#ede9fe" stroke-width="1.5"/>
      <rect x="34" y="0" width="11" height="58" rx="3" fill="#022c22" stroke="#34d399" stroke-width="1.5"/>
    </g>
    <!-- GPU mini & kipas -->
    <g transform="translate(184 26)">
      <rect width="32" height="58" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.8"/>
      <circle cx="16" cy="20" r="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <circle cx="16" cy="20" r="3" fill="#38bdf8"/>
      <circle cx="16" cy="43" r="10" fill="#0f172a" stroke="#fb923c" stroke-width="1.8"/>
      <circle cx="16" cy="43" r="3" fill="#fb923c"/>
    </g>
    <!-- Tanda panah pasang -->
    <path d="M98 76 L112 76 L106 70 M112 76 L106 82" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,

  urutan: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="urBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6366f1"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#urBg)"/>
    <circle cx="34" cy="22" r="34" fill="#a855f7" opacity="0.22"/>
    <circle cx="230" cy="96" r="42" fill="#38bdf8" opacity="0.18"/>
    <!-- 3 Kartu Langkah Berurutan -->
    <g transform="translate(22 24)">
      <rect width="62" height="68" rx="11" fill="#ffffff" opacity="0.96"/>
      <circle cx="31" cy="24" r="13" fill="#f59e0b"/>
      <text x="31" y="29" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="14" fill="#fff">1</text>
      <rect x="13" y="45" width="36" height="5" rx="2.5" fill="#94a3b8"/>
      <rect x="18" y="54" width="26" height="4" rx="2" fill="#cbd5e1"/>
    </g>
    <path d="M88 58 H96 L92 53 M96 58 L92 63" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g transform="translate(99 18)">
      <rect width="62" height="74" rx="11" fill="#ffffff" stroke="#fde047" stroke-width="2.5"/>
      <circle cx="31" cy="26" r="13" fill="#10b981"/>
      <text x="31" y="31" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="14" fill="#fff">2</text>
      <rect x="13" y="48" width="36" height="5" rx="2.5" fill="#64748b"/>
      <rect x="17" y="58" width="28" height="4" rx="2" fill="#cbd5e1"/>
    </g>
    <path d="M165 58 H173 L169 53 M173 58 L169 63" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g transform="translate(176 24)">
      <rect width="62" height="68" rx="11" fill="#ffffff" opacity="0.96"/>
      <circle cx="31" cy="24" r="13" fill="#3b82f6"/>
      <text x="31" y="29" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="14" fill="#fff">3</text>
      <path d="M23 50 L29 56 L40 44" fill="none" stroke="#10b981" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>`,

  kartu: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="krBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#9d174d"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#krBg)"/>
    <circle cx="130" cy="58" r="56" fill="#fbcfe8" opacity="0.14"/>
    <!-- Kartu Kiri -->
    <g transform="translate(36 18) rotate(-7)">
      <rect width="74" height="80" rx="12" fill="#fff" stroke="#fde047" stroke-width="2.5"/>
      <rect x="18" y="16" width="38" height="28" rx="6" fill="#0ea5e9"/>
      <text x="37" y="34" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="12" fill="#fff">RAM</text>
      <rect x="16" y="54" width="42" height="5" rx="2.5" fill="#94a3b8"/>
      <rect x="22" y="64" width="30" height="4" rx="2" fill="#cbd5e1"/>
    </g>
    <!-- Garis penghubung pasangan -->
    <path d="M108 58 Q130 34 152 58" fill="none" stroke="#fde047" stroke-width="3.2" stroke-dasharray="5 4" stroke-linecap="round"/>
    <circle cx="130" cy="46" r="10" fill="#fde047"/>
    <path d="M126 46 L129 49 L135 42" fill="none" stroke="#9d174d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Kartu Kanan -->
    <g transform="translate(152 14) rotate(7)">
      <rect width="74" height="80" rx="12" fill="#fff" stroke="#fde047" stroke-width="2.5"/>
      <circle cx="37" cy="30" r="15" fill="#f43f5e"/>
      <text x="37" y="35" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="15" fill="#fff">★</text>
      <rect x="14" y="54" width="46" height="5" rx="2.5" fill="#64748b"/>
      <rect x="20" y="64" width="34" height="4" rx="2" fill="#cbd5e1"/>
    </g>
  </svg>`,

  detektif: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="dtBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#1e3a8a"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#dtBg)"/>
    <!-- Monitor PC bermasalah -->
    <g transform="translate(46 16)">
      <rect width="122" height="72" rx="10" fill="#0f172a" stroke="#7dd3fc" stroke-width="2.5"/>
      <rect x="8" y="8" width="106" height="56" rx="5" fill="#1e293b"/>
      <polygon points="61,16 78,46 44,46" fill="#facc15"/>
      <text x="61" y="42" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="18" fill="#1e293b">!</text>
      <rect x="46" y="72" width="30" height="8" fill="#94a3b8"/>
      <rect x="34" y="80" width="54" height="6" rx="3" fill="#cbd5e1"/>
    </g>
    <!-- Kaca pembesar detektif -->
    <g transform="translate(152 24)">
      <circle cx="28" cy="28" r="24" fill="rgba(186, 230, 253, 0.3)" stroke="#fde047" stroke-width="5"/>
      <path d="M16 28 H24 L27 20 L31 36 L34 28 H40" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="45" y1="45" x2="64" y2="64" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
    </g>
  </svg>`,

  kilat: `<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="klBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#dc2626"/>
      </linearGradient>
    </defs>
    <rect width="260" height="116" fill="url(#klBg)"/>
    <!-- Tombol Benar (Hijau) -->
    <g transform="translate(26 26)">
      <rect width="68" height="64" rx="16" fill="#22c55e" stroke="#ffffff" stroke-width="2.8"/>
      <path d="M21 33 L31 43 L49 23" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- Petir & Stopwatch di tengah -->
    <g transform="translate(106 14)">
      <circle cx="24" cy="46" r="24" fill="#fef08a" opacity="0.24"/>
      <polygon points="28,4 8,48 24,48 18,86 44,38 27,38" fill="#fef08a" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>
    </g>
    <!-- Tombol Salah (Merah Muda/Coral) -->
    <g transform="translate(166 26)">
      <rect width="68" height="64" rx="16" fill="#ef4444" stroke="#ffffff" stroke-width="2.8"/>
      <path d="M23 21 L45 43 M45 21 L23 43" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    </g>
  </svg>`,
};

// Ilustrasi bioma per level pada Peta Level Boni Run (Level 1 - 5)
export const ILUSTRASI_BIOMA_BONI = {
  1: `<svg viewBox="0 0 132 78" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="b1s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient></defs>
    <rect width="132" height="78" fill="url(#b1s)"/>
    <circle cx="24" cy="18" r="9" fill="#fde047"/>
    <ellipse cx="92" cy="18" rx="16" ry="6" fill="#fff" opacity="0.9"/>
    <path d="M-8 78 Q36 32 82 78 Z" fill="#4ade80"/>
    <path d="M52 78 Q96 36 140 78 Z" fill="#22c55e"/>
    <rect x="0" y="60" width="132" height="18" fill="#16a34a"/>
    <rect x="54" y="28" width="20" height="20" rx="4" fill="#facc15" stroke="#b45309" stroke-width="2"/>
    <text x="64" y="43" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="13" fill="#fff">?</text>
  </svg>`,

  2: `<svg viewBox="0 0 132 78" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="b2s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#a7f3d0"/></linearGradient></defs>
    <rect width="132" height="78" fill="url(#b2s)"/>
    <ellipse cx="38" cy="18" rx="14" ry="5.5" fill="#fff" opacity="0.88"/>
    <path d="M-5 78 Q30 22 72 78 Z" fill="#10b981"/>
    <path d="M46 78 Q96 18 142 78 Z" fill="#059669"/>
    <rect x="0" y="62" width="132" height="16" fill="#047857"/>
    <circle cx="94" cy="30" r="6" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
    <circle cx="76" cy="38" r="5" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
  </svg>`,

  3: `<svg viewBox="0 0 132 78" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="b3s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#fde68a"/></linearGradient></defs>
    <rect width="132" height="78" fill="url(#b3s)"/>
    <circle cx="104" cy="20" r="11" fill="#fef08a"/>
    <polygon points="18,62 46,24 74,62" fill="#d97706" opacity="0.85"/>
    <path d="M-6 78 Q46 44 96 78 Z" fill="#f59e0b"/>
    <path d="M54 78 Q102 48 142 78 Z" fill="#eab308"/>
    <rect x="0" y="62" width="132" height="16" fill="#b45309"/>
    <!-- Kaktus -->
    <g fill="#15803d">
      <rect x="92" y="38" width="6" height="24" rx="3"/>
      <rect x="85" y="45" width="8" height="4" rx="2"/><rect x="85" y="41" width="4" height="8" rx="2"/>
      <rect x="97" y="48" width="7" height="4" rx="2"/><rect x="100" y="43" width="4" height="9" rx="2"/>
    </g>
  </svg>`,

  4: `<svg viewBox="0 0 132 78" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="b4s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
    <rect width="132" height="78" fill="url(#b4s)"/>
    <!-- Pohon pinus -->
    <polygon points="24,18 8,62 40,62" fill="#065f46"/>
    <polygon points="58,12 38,62 78,62" fill="#047857"/>
    <polygon points="98,20 80,62 116,62" fill="#065f46"/>
    <rect x="0" y="60" width="132" height="18" fill="#022c22"/>
    <!-- Kunang-kunang bercahaya -->
    <circle cx="34" cy="30" r="2.2" fill="#fef08a"/>
    <circle cx="82" cy="24" r="2.5" fill="#a7f3d0"/>
    <circle cx="110" cy="40" r="2" fill="#fef08a"/>
  </svg>`,

  5: `<svg viewBox="0 0 132 78" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="b5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="60%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs>
    <rect width="132" height="78" fill="url(#b5s)"/>
    <!-- Gunung salju -->
    <polygon points="10,64 46,16 82,64" fill="#64748b"/>
    <polygon points="34,32 46,16 58,32 51,29 46,34 41,29" fill="#ffffff"/>
    <polygon points="58,64 96,12 134,64" fill="#475569"/>
    <polygon points="82,31 96,12 110,31 102,28 96,33 90,28" fill="#ffffff"/>
    <rect x="0" y="60" width="132" height="18" fill="#f1f5f9"/>
    <!-- Salju & kristal -->
    <circle cx="22" cy="18" r="2" fill="#fff"/><circle cx="72" cy="14" r="2.2" fill="#fff"/>
    <circle cx="118" cy="22" r="2" fill="#fff"/><circle cx="64" cy="38" r="1.8" fill="#bae6fd"/>
  </svg>`,
};
