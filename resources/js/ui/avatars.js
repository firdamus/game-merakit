// resources/js/ui/avatars.js
// Avatar karakter pelajar (3 laki-laki, 3 perempuan) bergaya ilustrasi datar bersih.
// Tidak memakai clipPath/linearGradient ber-ID global agar aman dirender berulang di DOM.

function bungkusAvatar(id, latar, cincin, isi) {
  return (
    `<svg class="avatar-char" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar ${id}">` +
    `<circle cx="50" cy="50" r="50" fill="${latar}"/>` +
    `<circle cx="50" cy="50" r="46" fill="none" stroke="${cincin}" stroke-width="2.5" opacity="0.45"/>` +
    `<circle cx="76" cy="24" r="14" fill="#ffffff" opacity="0.14"/>` +
    isi +
    `</svg>`
  );
}

function bahuBaju(utama, kerah, aksen) {
  return (
    `<path d="M15 95C19 77 32 71 50 71s31 6 35 24A50 50 0 0 1 15 95z" fill="${utama}"/>` +
    `<path d="M38 71.5 50 82 62 71.5c-4-1-8-1.5-12-1.5s-8 .5-12 1.5z" fill="${kerah}"/>` +
    (aksen ? `<path d="M50 82v14" stroke="${aksen}" stroke-width="2" stroke-linecap="round"/>` : "")
  );
}

function wajah(kulit, bayang, alis) {
  return (
    `<rect x="43" y="56" width="14" height="18" rx="6" fill="${bayang}"/>` +
    `<ellipse cx="32" cy="48" rx="3.8" ry="4.6" fill="${kulit}"/>` +
    `<ellipse cx="68" cy="48" rx="3.8" ry="4.6" fill="${kulit}"/>` +
    `<path d="M33 44c0-13 7-20 17-20s17 7 17 20c0 12.5-7 21-17 21s-17-8.5-17-21z" fill="${kulit}"/>` +
    `<ellipse cx="38.5" cy="52" rx="3.4" ry="2" fill="#e11d48" opacity="0.16"/>` +
    `<ellipse cx="61.5" cy="52" rx="3.4" ry="2" fill="#e11d48" opacity="0.16"/>` +
    `<circle cx="43" cy="46.5" r="2.3" fill="#1e293b"/>` +
    `<circle cx="57" cy="46.5" r="2.3" fill="#1e293b"/>` +
    `<circle cx="43.8" cy="45.6" r="0.8" fill="#ffffff"/>` +
    `<circle cx="57.8" cy="45.6" r="0.8" fill="#ffffff"/>` +
    `<path d="M50 48.5v3.2" stroke="${bayang}" stroke-width="1.4" stroke-linecap="round"/>` +
    (alis
      ? `<path d="M38.5 41.2q4.3-2.2 8.2-.4M53.3 40.8q3.9-1.8 8.2.4" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round" fill="none"/>`
      : "") +
    `<path d="M44.8 55.8q5.2 4.2 10.4 0" stroke="#7f1d1d" stroke-width="1.9" stroke-linecap="round" fill="none"/>`
  );
}

const AVATAR_SVG = {
  // Raka: jaket teknisi biru-navy, rambut pendek rapi
  cowok1: bungkusAvatar(
    "cowok1",
    "#dbeafe",
    "#2563eb",
    bahuBaju("#1e3a8a", "#e0f2fe", "#38bdf8") +
      wajah("#f1c27d", "#d49b54", true) +
      `<path d="M31.5 44C30 25 41 19 52 19.5 63.5 20 70.5 27 68.5 44c-2-7.5-7-11.5-15-12.5-8.5-1-16 2-22 12.5z" fill="#1e293b"/>` +
      `<path d="M42 23c6-2 13-1 18 2" stroke="#475569" stroke-width="1.5" stroke-linecap="round" fill="none"/>`
  ),

  // Bima: kaus polo oranye, topi & kacamata kotak
  cowok2: bungkusAvatar(
    "cowok2",
    "#ffedd5",
    "#ea580c",
    bahuBaju("#0f766e", "#ccfbf1", "") +
      wajah("#c68642", "#9e6328", false) +
      `<path d="M31 38c0-14 9-20.5 19-20.5s19 6.5 19 20.5z" fill="#ea580c"/>` +
      `<path d="M29 36.5h48c3 0 3.5 3.6-1.5 4.2H30z" fill="#c2410c"/>` +
      `<rect x="36.5" y="42" width="11.2" height="8.6" rx="2.8" fill="#ffffff" fill-opacity="0.22" stroke="#0f172a" stroke-width="1.8"/>` +
      `<rect x="52.3" y="42" width="11.2" height="8.6" rx="2.8" fill="#ffffff" fill-opacity="0.22" stroke="#0f172a" stroke-width="1.8"/>` +
      `<path d="M47.7 46h4.6M36.5 45.5 32.5 44M63.5 45.5 67.5 44" stroke="#0f172a" stroke-width="1.7" stroke-linecap="round"/>`
  ),

  // Dito: rompi hijau lab + headset teknisi
  cowok3: bungkusAvatar(
    "cowok3",
    "#e0e7ff",
    "#4f46e5",
    bahuBaju("#334155", "#f8fafc", "#10b981") +
      wajah("#8d5524", "#6b3e17", true) +
      `<g fill="#111827"><circle cx="36" cy="29" r="7.2"/><circle cx="45.5" cy="24" r="8"/><circle cx="55.5" cy="24" r="8"/><circle cx="64.5" cy="29.5" r="7.2"/><circle cx="32.5" cy="37.5" r="4.8"/><circle cx="67.5" cy="37.5" r="4.8"/></g>` +
      `<path d="M30 45C28 16 72 16 70 45" stroke="#475569" stroke-width="3.2" stroke-linecap="round" fill="none"/>` +
      `<rect x="26.5" y="41" width="6.2" height="13" rx="3" fill="#0284c7"/>` +
      `<rect x="67.3" y="41" width="6.2" height="13" rx="3" fill="#0284c7"/>` +
      `<path d="M30 53.5q2 8 11.5 7.5" stroke="#475569" stroke-width="1.6" stroke-linecap="round" fill="none"/>` +
      `<circle cx="42.5" cy="61" r="2.1" fill="#0284c7"/>`
  ),

  // Nala: rambut panjang cokelat + jepit rapi + kardigan kuning
  cewek1: bungkusAvatar(
    "cewek1",
    "#fce7f3",
    "#db2777",
    `<path d="M27 45C24 18 76 18 73 45c2 13 2.5 24 1 33-16 8-32 8-48 0-1.5-9-1-20 1-33z" fill="#451a03"/>` +
      bahuBaju("#d97706", "#fef3c7", "") +
      wajah("#ffdbac", "#e0ad76", true) +
      `<path d="M31.5 44C29.5 23 41 18.5 51 18.5c11 0 20.5 7 17.5 25.5-2-7.5-7-12-14.5-13.5-5.5 6-13.5 9-22.5 13.5z" fill="#451a03"/>` +
      `<rect x="59" y="25.5" width="9" height="3.6" rx="1.8" fill="#e11d48" transform="rotate(18 63.5 27.3)"/>`
  ),

  // Sinta: hijab rapi ungu-indigo + pin kecil
  cewek2: bungkusAvatar(
    "cewek2",
    "#d1fae5",
    "#059669",
    `<path d="M23 58C21 19 79 19 77 58c1 12 4.5 23 11 34A50 50 0 0 1 12 92c6.5-11 10-22 11-34z" fill="#4338ca"/>` +
      `<path d="M31 79q19 10 38 0" stroke="#312e81" stroke-width="1.8" fill="none" opacity="0.65"/>` +
      `<ellipse cx="50" cy="47.5" rx="17" ry="19.5" fill="#312e81"/>` +
      `<ellipse cx="50" cy="48" rx="15" ry="17.5" fill="#e0ac69"/>` +
      `<ellipse cx="39.5" cy="53" rx="3" ry="1.8" fill="#e11d48" opacity="0.16"/>` +
      `<ellipse cx="60.5" cy="53" rx="3" ry="1.8" fill="#e11d48" opacity="0.16"/>` +
      `<circle cx="44" cy="47.5" r="2.1" fill="#1e293b"/>` +
      `<circle cx="56" cy="47.5" r="2.1" fill="#1e293b"/>` +
      `<circle cx="44.7" cy="46.7" r="0.75" fill="#ffffff"/>` +
      `<circle cx="56.7" cy="46.7" r="0.75" fill="#ffffff"/>` +
      `<path d="M40.5 42.2q3.4-1.8 6.8-.2M52.7 42q3.4-1.6 6.8.2" stroke="#3b2410" stroke-width="1.5" stroke-linecap="round" fill="none"/>` +
      `<path d="M45.5 56.5q4.5 3.5 9 0" stroke="#7f1d1d" stroke-width="1.8" stroke-linecap="round" fill="none"/>` +
      `<circle cx="62" cy="76" r="2.6" fill="#facc15"/>`
  ),

  // Maya: rambut bob rapi + kacamata bulat + jas lab biru muda
  cewek3: bungkusAvatar(
    "cewek3",
    "#fef3c7",
    "#d97706",
    `<path d="M27.5 46C25 19 75 19 72.5 46l.5 16.5c0 4.5-3 6-6.5 6H33.5c-3.5 0-6.5-1.5-6.5-6z" fill="#1e1b4b"/>` +
      bahuBaju("#0369a1", "#e0f2fe", "#38bdf8") +
      wajah("#c68642", "#9e6328", false) +
      `<path d="M31.5 42C29.5 22.5 70.5 22.5 68.5 42v-4.5q-18.5-6.5-37 0z" fill="#1e1b4b"/>` +
      `<circle cx="43" cy="46.5" r="5.6" fill="#ffffff" fill-opacity="0.2" stroke="#0f172a" stroke-width="1.7"/>` +
      `<circle cx="57" cy="46.5" r="5.6" fill="#ffffff" fill-opacity="0.2" stroke="#0f172a" stroke-width="1.7"/>` +
      `<path d="M48.6 46.5h2.8M37.4 45.8 33 44.5M62.6 45.8 67 44.5" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`
  )
};

// Avatar lama (cpu, ram, dst) dipetakan ke avatar karakter agar data lama tetap aman
const PETA_AVATAR_LAMA = {
  cpu: "cowok1",
  gpu: "cowok2",
  motherboard: "cowok3",
  ram: "cewek1",
  ssd: "cewek2",
  kipas: "cewek3"
};

export function ambilAvatarSvg(idAvatar) {
  return AVATAR_SVG[idAvatar] || AVATAR_SVG[PETA_AVATAR_LAMA[idAvatar]] || AVATAR_SVG.cowok1;
}
