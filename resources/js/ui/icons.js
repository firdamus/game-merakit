// resources/js/ui/icons.js
// Set ikon vektor khusus tema Rakit PC (gaya garis teknis presisi + aksen dua-warna).
// Garis mengikuti currentColor, bidang dasar memakai .ik-f, aksen memakai .ik-a.

export const SVG_ICONS = (function () {
  const buat = (isi) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${isi}</svg>`;

  return {
    // --- Hardware PC (proporsi komponen nyata) ---
    cpu: buat(
      '<rect class="ik-f" x="5" y="5" width="14" height="14" rx="2.5"/>' +
      '<rect x="8.5" y="8.5" width="7" height="7" rx="1"/>' +
      '<polygon class="ik-a" points="6.6,17.4 6.6,14.8 9.2,17.4"/>' +
      '<path d="M8.5 2.2V5M12 2.2V5M15.5 2.2V5M8.5 19v2.8M12 19v2.8M15.5 19v2.8M2.2 8.5H5M2.2 12H5M2.2 15.5H5M19 8.5h2.8M19 12h2.8M19 15.5h2.8"/>'
    ),
    ram: buat(
      '<path class="ik-f" d="M2.5 7.5A1.5 1.5 0 0 1 4 6h16a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 17h-6.5l-1-1.5-1 1.5H4a1.5 1.5 0 0 1-1.5-1.5z"/>' +
      '<rect class="ik-a" x="4.8" y="8.8" width="2.8" height="4.8" rx=".6"/>' +
      '<rect class="ik-a" x="9.1" y="8.8" width="2.8" height="4.8" rx=".6"/>' +
      '<rect class="ik-a" x="13.4" y="8.8" width="2.8" height="4.8" rx=".6"/>' +
      '<rect class="ik-a" x="17.5" y="8.8" width="1.7" height="4.8" rx=".5"/>' +
      '<path d="M5 17v2.2M7.8 17v2.2M15.8 17v2.2M18.6 17v2.2"/>'
    ),
    gpu: buat(
      '<path d="M2.5 5v14M2.5 5h2"/>' +
      '<rect class="ik-f" x="4.5" y="6" width="17" height="10.5" rx="2"/>' +
      '<circle cx="9.8" cy="11.2" r="3"/>' +
      '<circle cx="16.8" cy="11.2" r="3"/>' +
      '<circle class="ik-a" cx="9.8" cy="11.2" r="1.1"/>' +
      '<circle class="ik-a" cx="16.8" cy="11.2" r="1.1"/>' +
      '<path d="M7.5 16.5v2.3h8.5v-2.3"/>'
    ),
    motherboard: buat(
      '<rect class="ik-f" x="3" y="3" width="18" height="18" rx="2.5"/>' +
      '<rect class="ik-a" x="6" y="6" width="5.5" height="5.5" rx="1"/>' +
      '<path d="M14.8 5.8v6.4M17.6 5.8v6.4M6 15.2h6.8M6 18h5.2"/>' +
      '<rect x="15" y="15" width="3.5" height="3.5" rx=".7"/>'
    ),
    ssd: buat(
      '<rect class="ik-f" x="2.5" y="7" width="19" height="10" rx="1.8"/>' +
      '<path d="M2.5 10h2.2M2.5 12h2.2M2.5 14h2.2"/>' +
      '<rect class="ik-a" x="7" y="9.5" width="4.2" height="5" rx=".7"/>' +
      '<rect x="13" y="9.5" width="3.2" height="5" rx=".6"/>' +
      '<circle cx="19" cy="12" r="1.1"/>'
    ),
    kipas: buat(
      '<rect class="ik-f" x="3" y="3" width="18" height="18" rx="3.5"/>' +
      '<circle cx="12" cy="12" r="6.8"/>' +
      '<path d="M12 9.4c1.2-2.4 4.2-1.8 3.6.6M14.6 12c2.4 1.2 1.8 4.2-.6 3.6M12 14.6c-1.2 2.4-4.2 1.8-3.6-.6M9.4 12c-2.4-1.2-1.8-4.2.6-3.6"/>' +
      '<circle class="ik-a" cx="12" cy="12" r="2"/>'
    ),
    psu: buat(
      '<rect class="ik-f" x="2.5" y="5.5" width="19" height="13" rx="2.2"/>' +
      '<circle cx="9.2" cy="12" r="4"/>' +
      '<circle cx="9.2" cy="12" r="1.3"/>' +
      '<path class="ik-a" d="M17.3 8.2 15 12.1h2.2l-1 3.7 2.8-4.2h-2.1z"/>' +
      '<path d="M14.5 16h4.5"/>'
    ),
    wrench: buat(
      '<path class="ik-f" d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17a2.1 2.1 0 1 0 3 3l4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.5 2.5-2.1-2.1z"/>' +
      '<circle class="ik-a" cx="5.5" cy="18.5" r="1.1"/>'
    ),

    // --- Navigasi & UI Umum ---
    home: buat(
      '<path class="ik-f" d="M3.5 10.8 12 3.8l8.5 7v8.2a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8z"/>' +
      '<path class="ik-a" d="M9.6 20.8v-5.6a1.4 1.4 0 0 1 1.4-1.4h2a1.4 1.4 0 0 1 1.4 1.4v5.6z"/>'
    ),
    book: buat(
      '<path class="ik-f" d="M12 6.8C10.2 5.4 7.6 4.8 4 4.8v13.4c3.6 0 6.2.6 8 2 1.8-1.4 4.4-2 8-2V4.8c-3.6 0-6.2.6-8 2z"/>' +
      '<path d="M12 6.8v13.4"/>' +
      '<path class="ik-a" d="M15.4 5v5.2l1.6-1.2 1.6 1.2V5z"/>'
    ),
    layers: buat(
      '<polygon class="ik-a" points="12,3.2 21,8 12,12.8 3,8"/>' +
      '<path class="ik-f" d="m3 12.2 9 4.8 9-4.8"/>' +
      '<path d="m3 16.2 9 4.8 9-4.8"/>'
    ),
    gear: buat(
      '<circle class="ik-f" cx="12" cy="12" r="7.2" stroke-dasharray="3.2 2.4"/>' +
      '<circle cx="12" cy="12" r="5.5"/>' +
      '<circle class="ik-a" cx="12" cy="12" r="2.4"/>' +
      '<path d="M12 2.2v2.2M12 19.6v2.2M2.2 12h2.2M19.6 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"/>'
    ),
    checkCircle: buat(
      '<circle class="ik-f" cx="12" cy="12" r="9.2"/>' +
      '<path d="m8 12.3 2.7 2.8 5.5-6" stroke-width="2.3"/>'
    ),
    check: buat('<path d="m5 12.5 4.5 4.5 9.5-9.5" stroke-width="2.4"/>'),
    xMark: buat('<path d="M17.5 6.5 6.5 17.5M6.5 6.5l11 11" stroke-width="2.3"/>'),
    close: buat('<path d="M18 6 6 18M6 6l12 12" stroke-width="2.2"/>'),
    trophy: buat(
      '<path d="M7.2 5.2H4.5a2.3 2.3 0 0 0 0 4.6h2.7M16.8 5.2h2.7a2.3 2.3 0 0 1 0 4.6h-2.7"/>' +
      '<path class="ik-a" d="M7.2 3.5h9.6v5.8a4.8 4.8 0 0 1-9.6 0z"/>' +
      '<path d="M12 14.1v3.7M8.5 20.8h7"/>' +
      '<path class="ik-f" d="M9.5 17.8h5l1 3h-7z"/>'
    ),
    volume2: buat(
      '<path class="ik-f" d="M11 5.2 6.2 9H3.2v6h3L11 18.8z"/>' +
      '<path d="M15.4 8.8a4.8 4.8 0 0 1 0 6.4M18.4 6a8.6 8.6 0 0 1 0 12"/>'
    ),
    volumeX: buat(
      '<path class="ik-f" d="M11 5.2 6.2 9H3.2v6h3L11 18.8z"/>' +
      '<path d="m16 9.5 5 5M21 9.5l-5 5"/>'
    ),
    clock: buat(
      '<circle class="ik-f" cx="12" cy="12" r="9.2"/>' +
      '<path d="M12 7v5.2l3.4 2"/>'
    ),
    alertTriangle: buat(
      '<path class="ik-f" d="M10.4 4.1 2.4 18a1.9 1.9 0 0 0 1.6 2.8h16a1.9 1.9 0 0 0 1.6-2.8L13.6 4.1a1.9 1.9 0 0 0-3.2 0z"/>' +
      '<path d="M12 9.4v4.2M12 17.1h.01" stroke-width="2.2"/>'
    ),
    gamepad: buat(
      '<path class="ik-f" d="M6.5 7.6h11a4.4 4.4 0 0 1 4.3 5.2l-.7 3.5a2.5 2.5 0 0 1-4.3 1.2l-1.9-1.7H9.1l-1.9 1.7a2.5 2.5 0 0 1-4.3-1.2l-.7-3.5a4.4 4.4 0 0 1 4.3-5.2z"/>' +
      '<path d="M8 10.6v3M6.5 12.1h3"/>' +
      '<circle class="ik-a" cx="15.5" cy="11.2" r="1.15"/>' +
      '<circle class="ik-a" cx="17.8" cy="13.3" r="1.15"/>'
    ),
    star: buat(
      '<path class="ik-a" d="m12 3.2 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.5l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>'
    ),
    puzzle: buat(
      '<path class="ik-f" d="M10 3.8a2 2 0 0 1 4 0V5h3.2a1.2 1.2 0 0 1 1.2 1.2v3.3H17a2 2 0 0 0 0 4h1.4v3.3a1.2 1.2 0 0 1-1.2 1.2H14v-1.4a2 2 0 0 0-4 0V18H6.8a1.2 1.2 0 0 1-1.2-1.2v-3.3H7a2 2 0 0 0 0-4H5.6V6.2A1.2 1.2 0 0 1 6.8 5H10z"/>' +
      '<circle class="ik-a" cx="12" cy="11.5" r="1.4"/>'
    ),
    search: buat(
      '<circle class="ik-f" cx="10.6" cy="10.6" r="6.6"/>' +
      '<path d="m15.6 15.6 4.8 4.8" stroke-width="2.4"/>' +
      '<path class="ik-a" d="M8.2 8.2a3.4 3.4 0 0 1 3.5-.8"/>'
    ),
    bolt: buat(
      '<path class="ik-a" d="M13.2 2.4 4.8 13.4h6.1L10 21.6l9.2-11.8h-6.4z"/>'
    ),
    cards: buat(
      '<rect class="ik-f" x="3.2" y="6.8" width="11.5" height="13.6" rx="2"/>' +
      '<rect class="ik-a" x="9.3" y="3.4" width="11.5" height="13.6" rx="2"/>' +
      '<path d="M13.2 8.3a1.9 1.9 0 1 1 2.4 1.8c-.4.2-.6.5-.6.9M15 13.2h.01" stroke-width="1.8"/>'
    ),
    listOrder: buat(
      '<path d="M10.2 6.8h10.3M10.2 12h10.3M10.2 17.2h10.3"/>' +
      '<rect class="ik-a" x="3.5" y="5" width="3.6" height="3.6" rx=".9"/>' +
      '<rect class="ik-a" x="3.5" y="10.2" width="3.6" height="3.6" rx=".9"/>' +
      '<rect class="ik-a" x="3.5" y="15.4" width="3.6" height="3.6" rx=".9"/>'
    ),
    medal: buat(
      '<path d="M8.2 2.8 10.8 9M15.8 2.8 13.2 9" stroke-width="2.2"/>' +
      '<circle class="ik-a" cx="12" cy="15" r="5.5"/>' +
      '<path d="m12 12.5.8 1.7 1.9.3-1.4 1.3.3 1.9-1.6-.9-1.6.9.3-1.9-1.4-1.3 1.9-.3z" stroke-width="1.2"/>'
    ),
    flame: buat(
      '<path class="ik-a" d="M12.2 2.8c1 3.3 5 5.4 5 9.6a5.2 5.2 0 0 1-10.4 0c0-2 1-3.3 2-4.2.2 1.2.8 2 1.7 2.4-.2-3 .4-5.5 1.7-7.8z"/>'
    ),
    lock: buat(
      '<rect class="ik-f" x="5.2" y="10.6" width="13.6" height="9.8" rx="2.4"/>' +
      '<path d="M8.2 10.6V8a3.8 3.8 0 0 1 7.6 0v2.6"/>' +
      '<circle class="ik-a" cx="12" cy="15.4" r="1.4"/>'
    ),
    video: buat(
      '<rect class="ik-f" x="2.6" y="5.2" width="18.8" height="13.6" rx="2.8"/>' +
      '<polygon class="ik-a" points="10.2,8.8 16.2,12 10.2,15.2"/>'
    ),
    play: buat(
      '<polygon class="ik-a" points="7.5,5.2 19,12 7.5,18.8"/>'
    ),
    user: buat(
      '<circle class="ik-a" cx="12" cy="8.2" r="3.6"/>' +
      '<path class="ik-f" d="M4.8 19.6a7.2 7.2 0 0 1 14.4 0"/>'
    ),
    key: buat(
      '<circle class="ik-a" cx="8.2" cy="12" r="4"/>' +
      '<path d="M12.2 12h8.6M17.4 12v3M20.2 12v2.2"/>'
    ),
    logout: buat(
      '<path class="ik-f" d="M10 4.5H5.8A1.8 1.8 0 0 0 4 6.3v11.4a1.8 1.8 0 0 0 1.8 1.8H10"/>' +
      '<path d="M14.5 16.5 19.2 12l-4.7-4.5M19 12H9.5"/>'
    ),
    folder: buat(
      '<path class="ik-f" d="M3.2 6.8A1.8 1.8 0 0 1 5 5h4.2l2 2.2H19a1.8 1.8 0 0 1 1.8 1.8v8.2A1.8 1.8 0 0 1 19 19H5a1.8 1.8 0 0 1-1.8-1.8z"/>'
    ),
    target: buat(
      '<circle class="ik-f" cx="12" cy="12" r="8.8"/>' +
      '<circle cx="12" cy="12" r="5"/>' +
      '<circle class="ik-a" cx="12" cy="12" r="1.9"/>'
    ),
    seedling: buat(
      '<path d="M12 20.5V10.5"/>' +
      '<path class="ik-f" d="M12 12.2C12 7.6 15.8 4.8 20 4.8c0 4.2-2.8 7.4-8 7.4z"/>' +
      '<path class="ik-a" d="M12 14.5C12 10.8 8.8 8.4 5 8.4c0 3.6 2.5 6.1 7 6.1z"/>'
    ),
    bulb: buat(
      '<path class="ik-f" d="M8.5 15.2a5.5 5.5 0 1 1 7 0c-.6.6-1 1.4-1 2.3H9.5c0-.9-.4-1.7-1-2.3z"/>' +
      '<path class="ik-a" d="M9.6 17.8h4.8v1.5a1.6 1.6 0 0 1-1.6 1.6h-1.6a1.6 1.6 0 0 1-1.6-1.6z"/>'
    ),
    refresh: buat(
      '<path d="M20 11.2A8 8 0 0 0 6.2 6.4L4 8.6M4 4.5v4.1h4.1M4 12.8a8 8 0 0 0 13.8 4.8l2.2-2.2M20 19.5v-4.1h-4.1"/>'
    ),
    clipboard: buat(
      '<rect class="ik-f" x="5" y="4.8" width="14" height="16" rx="2.2"/>' +
      '<rect class="ik-a" x="8.8" y="2.8" width="6.4" height="3.2" rx="1"/>' +
      '<path d="M8.5 10.8h7M8.5 14.2h7M8.5 17.4h4.5"/>'
    ),
    externalLink: buat(
      '<path d="M14.5 4.5h5v5M19.5 4.5 11.8 12.2M17.5 13.5v4.2a1.8 1.8 0 0 1-1.8 1.8H6.3a1.8 1.8 0 0 1-1.8-1.8V8.3a1.8 1.8 0 0 1 1.8-1.8h4.2"/>'
    ),
    shield: buat(
      '<path class="ik-f" d="M12 3.2 4.8 6v5.8c0 4.6 3.1 8 7.2 9.4 4.1-1.4 7.2-4.8 7.2-9.4V6z"/>' +
      '<path class="ik-a" d="m9.3 12.2 2 2 3.6-4" stroke="currentColor" stroke-width="2"/>'
    )
  };
})();

export function ikonInline(nama, kelas = "") {
  const svg = SVG_ICONS[nama] || "";
  if (!svg) return "";
  return `<span class="ik-inline${kelas ? " " + kelas : ""}" aria-hidden="true">${svg}</span>`;
}
