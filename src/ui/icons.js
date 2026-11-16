// src/ui/icons.js
// Ikon dua-warna (SVG inline). Garis mengikuti warna teks, isi lembut = kelas ik-f,
// aksen emas = kelas ik-a (lihat src/styles/11-ikon-avatar.css).

export const SVG_ICONS = (function () {
  // Ikon dua-warna: garis mengikuti warna teks (currentColor), isi lembut
  // memakai kelas ik-f, dan aksen emas memakai kelas ik-a (lihat css/style.css).
  const buat = (isi) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${isi}</svg>`;
  return {
    cpu: buat('<rect class="ik-f" x="4.5" y="4.5" width="15" height="15" rx="3"/><rect class="ik-a" x="9" y="9" width="6" height="6" rx="1.4"/><path d="M9 2v2.5M15 2v2.5M9 19.5V22M15 19.5V22M2 9h2.5M2 15h2.5M19.5 9H22M19.5 15H22"/>'),
    ram: buat('<rect class="ik-f" x="2" y="6.5" width="20" height="10.5" rx="2"/><rect class="ik-a" x="4.5" y="9" width="3" height="5" rx=".7"/><rect class="ik-a" x="9" y="9" width="3" height="5" rx=".7"/><rect class="ik-a" x="13.5" y="9" width="3" height="5" rx=".7"/><path d="M5 17v2.5M8 17v2.5M16 17v2.5M19 17v2.5"/>'),
    gpu: buat('<rect class="ik-f" x="2" y="5" width="20" height="12.5" rx="2.5"/><circle cx="8" cy="11.2" r="3.4"/><circle cx="16" cy="11.2" r="3.4"/><circle class="ik-a" cx="8" cy="11.2" r="1.1"/><circle class="ik-a" cx="16" cy="11.2" r="1.1"/><path d="M5 17.5V20M19 17.5V20"/>'),
    motherboard: buat('<rect class="ik-f" x="3" y="3" width="18" height="18" rx="3"/><rect class="ik-a" x="6" y="6" width="6" height="6" rx="1.2"/><path d="M15 6.5h3M15 9.5h3M6 15.5h2M6 18h2M12 16h6M12 18.5h6"/>'),
    ssd: buat('<rect class="ik-f" x="3" y="5.5" width="18" height="13" rx="3"/><circle class="ik-a" cx="7.5" cy="12" r="1.7"/><path d="M12 9.5h6M12 12h6M12 14.5h6"/>'),
    kipas: buat('<circle class="ik-f" cx="12" cy="12" r="9.5"/><path d="M12 9.6C12.4 6.6 16.4 6.8 15.8 9.6 15.5 11 13.4 11.6 12 11.6M9.6 12C6.6 11.6 6.8 7.6 9.6 8.2 11 8.5 11.6 10.6 11.6 12M12 14.4C11.6 17.4 7.6 17.2 8.2 14.4 8.5 13 10.6 12.4 12 12.4M14.4 12C17.4 12.4 17.2 16.4 14.4 15.8 13 15.5 12.4 13.4 12.4 12"/><circle class="ik-a" cx="12" cy="12" r="1.6"/>'),
    gear: buat('<path class="ik-f" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/><circle class="ik-a" cx="12" cy="12" r="3.2"/>'),
    home: buat('<path class="ik-f" d="M3 10.5 12 3l9 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><rect class="ik-a" x="9.5" y="13.5" width="5" height="7.5" rx="1.2"/>'),
    book: buat('<path class="ik-f" d="M12 7C10.4 5.6 7.8 5 4 5v13c3.8 0 6.4.6 8 2 1.6-1.4 4.2-2 8-2V5c-3.8 0-6.4.6-8 2z"/><path d="M12 7v13"/><path class="ik-a" d="M15.6 5.1V10l1.6-1.2 1.6 1.2V5z"/>'),
    checkCircle: buat('<circle class="ik-f" cx="12" cy="12" r="9.5"/><path d="m7.6 12.4 3 3 5.8-6.4" stroke-width="2.4"/>'),
    trophy: buat('<path d="M7 5H4.5a2.5 2.5 0 0 0 0 5H7M17 5h2.5a2.5 2.5 0 0 1 0 5H17"/><path class="ik-a" d="M7 3h10v6.5a5 5 0 0 1-10 0z"/><path d="M12 14.5V18M8.5 21h7"/><path class="ik-f" d="M9.5 18h5l1 3h-7z"/>'),
    volume2: buat('<path class="ik-f" d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.6a5 5 0 0 1 0 6.8M18.6 5.6a9 9 0 0 1 0 12.8"/>'),
    volumeX: buat('<path class="ik-f" d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),
    clock: buat('<circle class="ik-f" cx="12" cy="12" r="9.5"/><path d="M12 6.8V12l3.4 2"/>'),
    alertTriangle: buat('<path class="ik-f" d="M10.3 3.9 2 18.2a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17.2h.01" stroke-width="2.2"/>'),
    gamepad: buat('<path class="ik-f" d="M6.5 7.5h11a4.5 4.5 0 0 1 4.4 5.4l-.7 3.6a2.6 2.6 0 0 1-4.4 1.3L14.9 16H9.1l-1.9 1.8a2.6 2.6 0 0 1-4.4-1.3l-.7-3.6a4.5 4.5 0 0 1 4.4-5.4z"/><path d="M8 10.5v3.2M6.4 12.1h3.2"/><circle class="ik-a" cx="15.6" cy="11.2" r="1.1"/><circle class="ik-a" cx="17.8" cy="13.4" r="1.1"/>'),
    star: buat('<path class="ik-a" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    puzzle: buat('<path class="ik-f" d="M10 3.5a2 2 0 0 1 4 0V5h3.5a1 1 0 0 1 1 1v3.5h-1.5a2 2 0 0 0 0 4h1.5V17a1 1 0 0 1-1 1H14v-1.5a2 2 0 0 0-4 0V18H6.5a1 1 0 0 1-1-1v-3.5H7a2 2 0 0 0 0-4H5.5V6a1 1 0 0 1 1-1H10z"/><circle class="ik-a" cx="12" cy="11.5" r="1.4"/>'),
    search: buat('<circle class="ik-f" cx="10.5" cy="10.5" r="6.8"/><path d="m15.6 15.6 5 5" stroke-width="2.6"/><circle class="ik-a" cx="8.3" cy="8.3" r="1.5"/>'),
    bolt: buat('<path class="ik-a" d="M13.2 2 4.5 13.6h6.3L9.9 22l9.6-12.2h-6.6z"/>'),
    cards: buat('<rect class="ik-f" x="3" y="6.5" width="12" height="14" rx="2.2"/><rect class="ik-a" x="9" y="3" width="12" height="14" rx="2.2"/><path d="M13 8.2a2 2 0 1 1 2.6 1.9c-.5.2-.6.5-.6 1M15 13.2h.01" stroke-width="1.7"/>'),
    listOrder: buat('<path d="M10 6.5h11M10 12h11M10 17.5h11"/><circle class="ik-a" cx="4.6" cy="6.5" r="1.8"/><circle class="ik-a" cx="4.6" cy="12" r="1.8"/><circle class="ik-a" cx="4.6" cy="17.5" r="1.8"/>'),
    medal: buat('<path d="M8 2.5 10.8 9M16 2.5 13.2 9" stroke-width="2.4"/><circle class="ik-a" cx="12" cy="15" r="5.6"/><path d="m12 12.4.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z" stroke-width="1.2"/>'),
    psu: buat('<rect class="ik-f" x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="9" cy="12" r="3.2"/><circle cx="9" cy="12" r="1" stroke-width="1.2"/><path class="ik-a" d="M17.2 8.2 14.6 12h2.3l-1.1 3.8 3.1-4.2h-2.4z"/>'),
    flame: buat('<path class="ik-a" d="M12 2.5c.9 3.4 5.2 5.6 5.2 10a5.2 5.2 0 0 1-10.4 0c0-2 1-3.3 2-4.3.2 1.3.8 2.1 1.7 2.5C10.3 7.2 10.7 4.6 12 2.5z"/>'),
    lock: buat('<rect class="ik-f" x="5" y="10.5" width="14" height="10" rx="2.6"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle class="ik-a" cx="12" cy="15.5" r="1.4"/>'),
    close: buat('<path d="M18 6 6 18M6 6l12 12" stroke-width="2.2"/>')
  };
})();
