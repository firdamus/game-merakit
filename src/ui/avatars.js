// src/ui/avatars.js
// Avatar karakter (3 laki-laki, 3 perempuan) berupa ilustrasi SVG inline.
// ID avatar disimpan di profil pemain; nama tampilannya ada di CONFIG.AVATAR_LIST.

// ---- Avatar karakter (3 laki-laki, 3 perempuan) - ilustrasi SVG inline ----
function bungkusAvatar(id, c1, c2, isi) {
  return `<svg class="avatar-char" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar ${id}"><defs><linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><clipPath id="kp-${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#kp-${id})"><rect width="100" height="100" fill="url(#bg-${id})"/>${isi}</g></svg>`;
}
function badan(baju, bayang) {
  return `<path d="M10 100C12 80 28 72 50 72s38 8 40 28z" fill="${baju}"/><path d="M40 72q10 13 20 0z" fill="${bayang}"/>`;
}
function wajah(kulit, bayang, alis) {
  return `<rect x="42" y="56" width="16" height="20" rx="6" fill="${bayang}"/>` +
    `<circle cx="31.5" cy="46" r="4" fill="${kulit}"/><circle cx="68.5" cy="46" r="4" fill="${kulit}"/>` +
    `<ellipse cx="50" cy="44" rx="19" ry="21" fill="${kulit}"/>` +
    `<circle cx="37" cy="51" r="3.2" fill="#f87171" opacity=".22"/><circle cx="63" cy="51" r="3.2" fill="#f87171" opacity=".22"/>` +
    `<ellipse cx="42.5" cy="46" rx="2.1" ry="2.7" fill="#1e293b"/><ellipse cx="57.5" cy="46" rx="2.1" ry="2.7" fill="#1e293b"/>` +
    `<circle cx="43.2" cy="45" r=".8" fill="#fff"/><circle cx="58.2" cy="45" r=".8" fill="#fff"/>` +
    (alis ? `<path d="M38.5 40.5Q42.5 38.3 46.2 40.3M53.8 40.3Q57.5 38.3 61.5 40.5" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" fill="none"/>` : "") +
    `<path d="M44.5 54.5Q50 59 55.5 54.5" stroke="#7f1d1d" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
}

const AVATAR_SVG = {
  // Laki-laki 1: rambut pendek rapi, hoodie
  cowok1: bungkusAvatar("cowok1", "#22d3ee", "#2563eb",
    badan("#334155", "#1e293b") + `<path d="M45 77v9M55 77v9" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>` +
    wajah("#f1c27d", "#d9a05b", true) +
    `<path d="M30.5 43C28 23 40 18 51 18.5 63 19 72 26 69.5 43 67 35 62 31 54 30 46 29 36 31 30.5 43z" fill="#1f2937"/>`),
  // Laki-laki 2: topi + kacamata
  cowok2: bungkusAvatar("cowok2", "#fb923c", "#e11d48",
    badan("#7c3aed", "#5b21b6") +
    wajah("#c68642", "#a86b2f", false) +
    `<path d="M30 38C29 21 41 15.5 51 15.5 62 15.5 71 22 70 38z" fill="#2563eb"/><path d="M29 37h51q4 0 2 4-2 2-8 2H30z" fill="#1e40af"/>` +
    `<circle cx="42.5" cy="47" r="6" fill="#fff" fill-opacity=".18" stroke="#0f172a" stroke-width="1.6"/><circle cx="57.5" cy="47" r="6" fill="#fff" fill-opacity=".18" stroke="#0f172a" stroke-width="1.6"/><path d="M48.5 47h3M36.5 46 32 44.5M63.5 46 68 44.5" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>`),
  // Laki-laki 3: rambut keriting + headset
  cowok3: bungkusAvatar("cowok3", "#a78bfa", "#4f46e5",
    badan("#10b981", "#047857") +
    wajah("#8d5524", "#6f4119", true) +
    `<g fill="#0f172a"><circle cx="35" cy="29" r="8"/><circle cx="45" cy="23.5" r="9"/><circle cx="56" cy="23" r="9"/><circle cx="65.5" cy="29.5" r="8"/><circle cx="31.5" cy="38" r="5"/><circle cx="68.5" cy="38" r="5"/></g>` +
    `<path d="M29.5 45C27 14 73 14 70.5 45" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round" fill="none"/><rect x="26.5" y="41" width="6" height="13" rx="3" fill="#38bdf8"/><rect x="67.5" y="41" width="6" height="13" rx="3" fill="#38bdf8"/><path d="M29.5 53Q31 62 41 61.5" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="42" cy="61.5" r="2.2" fill="#38bdf8"/>`),
  // Perempuan 1: rambut panjang + jepit bunga
  cewek1: bungkusAvatar("cewek1", "#f472b6", "#9333ea",
    `<path d="M27.5 44C23 16 77 16 72.5 44 75 58 76 70 74 80Q50 90 26 80C24 70 25 58 27.5 44z" fill="#4a2511"/>` +
    badan("#fbbf24", "#d97706") +
    wajah("#ffdbac", "#e8b98a", true) +
    `<path d="M30.5 44C28 22 41 17.5 51 17.5 63 17.5 73 25 69.5 44 68 36 63 31 55 29.5 49 36 40 39 30.5 44z" fill="#4a2511"/>` +
    `<circle cx="64" cy="27" r="3.2" fill="#f43f5e"/><circle cx="64" cy="27" r="1.2" fill="#fde047"/>`),
  // Perempuan 2: hijab
  cewek2: bungkusAvatar("cewek2", "#34d399", "#0891b2",
    `<path d="M22 58C20 18 80 18 78 58 79 72 84 84 92 100H8C16 84 21 72 22 58z" fill="#7c3aed"/>` +
    `<path d="M30 80Q50 92 70 80" stroke="#5b21b6" stroke-width="1.5" fill="none" opacity=".7"/>` +
    `<ellipse cx="50" cy="47" rx="17.5" ry="20" fill="#5b21b6"/><ellipse cx="50" cy="47.5" rx="15.5" ry="18" fill="#e0ac69"/>` +
    `<circle cx="39.5" cy="53" r="3" fill="#f87171" opacity=".22"/><circle cx="60.5" cy="53" r="3" fill="#f87171" opacity=".22"/>` +
    `<ellipse cx="44" cy="47" rx="2" ry="2.6" fill="#1e293b"/><ellipse cx="56" cy="47" rx="2" ry="2.6" fill="#1e293b"/><circle cx="44.7" cy="46" r=".8" fill="#fff"/><circle cx="56.7" cy="46" r=".8" fill="#fff"/>` +
    `<path d="M40.5 41.5Q44 39.5 47.4 41.3M52.6 41.3Q56 39.5 59.5 41.5" stroke="#3b2410" stroke-width="1.5" stroke-linecap="round" fill="none"/>` +
    `<path d="M45.5 56Q50 60 54.5 56" stroke="#7f1d1d" stroke-width="1.8" stroke-linecap="round" fill="none"/>` +
    `<circle cx="62" cy="77" r="2.5" fill="#fde047"/>`),
  // Perempuan 3: rambut bob + kacamata
  cewek3: bungkusAvatar("cewek3", "#fcd34d", "#f97316",
    `<path d="M26.5 46C24 17 76 17 73.5 46L74 63Q74 68 69 68H31Q26 68 26.5 63z" fill="#1e1b4b"/>` +
    badan("#0ea5e9", "#0369a1") +
    wajah("#c68642", "#a86b2f", false) +
    `<path d="M30.5 42C28.5 21 71.5 21 69.5 42V37Q50 30 30.5 37z" fill="#1e1b4b"/>` +
    `<rect x="36.5" y="41.5" width="11" height="9" rx="3" fill="#fff" fill-opacity=".18" stroke="#0f172a" stroke-width="1.5"/><rect x="52.5" y="41.5" width="11" height="9" rx="3" fill="#fff" fill-opacity=".18" stroke="#0f172a" stroke-width="1.5"/><path d="M47.5 45.5h5" stroke="#0f172a" stroke-width="1.5"/>` +
    `<rect x="60" y="30" width="7" height="3" rx="1.5" fill="#fde047" transform="rotate(-20 63.5 31.5)"/>`)
};

// Avatar lama (cpu, ram, dst) dipetakan ke avatar karakter agar data lama tetap aman
const PETA_AVATAR_LAMA = { cpu: "cowok1", gpu: "cowok2", motherboard: "cowok3", ram: "cewek1", ssd: "cewek2", kipas: "cewek3" };


export function ambilAvatarSvg(idAvatar) {
  return AVATAR_SVG[idAvatar] || AVATAR_SVG[PETA_AVATAR_LAMA[idAvatar]] || AVATAR_SVG.cowok1;
}
