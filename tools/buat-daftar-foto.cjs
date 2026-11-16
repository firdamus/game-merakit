// tools/buat-daftar-foto.cjs
// Membuat public/assets/images/materi/daftar-foto.json dari isi folder itu.
// Game memakai daftar ini untuk tahu foto mana yang sudah ada (jpg/png/webp).
// Dijalankan otomatis oleh "npm run dev" dan "npm run build"; manual: "npm run foto".
const fs = require("fs");
const path = require("path");

const folder = path.join(__dirname, "..", "public", "assets", "images", "materi");
const keluar = path.join(folder, "daftar-foto.json");
const EKSTENSI = [".jpg", ".jpeg", ".png", ".webp"];

fs.mkdirSync(folder, { recursive: true });
const daftar = {};
for (const nama of fs.readdirSync(folder).sort()) {
  const ext = path.extname(nama).toLowerCase();
  if (!EKSTENSI.includes(ext)) continue;
  const dasar = path.basename(nama, path.extname(nama));
  if (daftar[dasar]) {
    console.warn(`Peringatan: "${dasar}" ada lebih dari satu (${daftar[dasar]} dan ${nama}). Dipakai: ${daftar[dasar]}`);
    continue;
  }
  daftar[dasar] = nama;
}
fs.writeFileSync(keluar, JSON.stringify(daftar, null, 2) + "\n");
console.log(`daftar-foto.json: ${Object.keys(daftar).length} foto ditemukan.`);
