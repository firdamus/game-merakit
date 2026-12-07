// src/ui/gambar.js
// Gambar pengganti bila foto lokal tidak ditemukan.

import { escapeHtml } from "../utils/html.js";

// Pengganti SVG jika gambar foto lokal tidak ditemukan (Bagian H: Ketahanan)
export function tanganiGambarRusak(el, namaItem, subjudul) {
  el.onerror = null; // Cegah infinite loop
  const svgData = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="100%" height="100%">
    <rect width="100%" height="100%" fill="#3a2394" stroke="#ffd23f" stroke-width="4" rx="16"/>
    <circle cx="200" cy="100" r="40" fill="#4a2fb8" stroke="#ffd23f" stroke-width="3"/>
    <path d="M185 100h30M200 85v30" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
    <text x="200" y="170" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle" font-family="sans-serif">${escapeHtml(namaItem || "Foto Komponen")}</text>
    <text x="200" y="195" fill="#d9d2ff" font-size="11" text-anchor="middle" font-family="sans-serif">${escapeHtml(subjudul || "SIMULASI HARDWARE PC")}</text>
  </svg>`;
  el.src = "data:image/svg+xml;utf8," + encodeURIComponent(svgData);
}

// Dipanggil dari atribut onerror="..." pada HTML hasil render, jadi harus global.
window.tanganiGambarRusak = tanganiGambarRusak;
