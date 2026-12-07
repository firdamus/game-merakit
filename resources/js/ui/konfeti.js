// src/ui/konfeti.js
// Efek konfeti perayaan (jawaban benar / rekor baru). Gayanya ada di src/styles/13-tema-permen.css.

// Konfeti perayaan (dipanggil saat jawaban benar / rekor baru)
export function tampilkanKonfeti(jumlah) {
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warna = ["#ffd23f", "#ff4fa3", "#38d5ff", "#3ddc97", "#ff8a3d", "#c77dff"];
    const wadah = document.createElement("div");
    wadah.className = "konfeti-wadah";
    for (let i = 0; i < (jumlah || 26); i++) {
      const k = document.createElement("i");
      k.className = "konfeti-keping";
      k.style.left = Math.round(Math.random() * 100) + "%";
      k.style.background = warna[i % warna.length];
      k.style.animationDelay = (Math.random() * 0.35).toFixed(2) + "s";
      k.style.animationDuration = (1.4 + Math.random() * 1.1).toFixed(2) + "s";
      k.style.transform = "rotate(" + Math.round(Math.random() * 360) + "deg)";
      wadah.appendChild(k);
    }
    document.body.appendChild(wadah);
    setTimeout(() => wadah.remove(), 3000);
  } catch (e) { /* konfeti hanya hiasan, abaikan galat */ }
}
