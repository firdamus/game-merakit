// src/games/boni/masukan.js - status input bersama (tombol sentuh + keyboard).

export const masukan = { kiri: false, kanan: false, lompat: false };

export function resetMasukan() {
  masukan.kiri = false;
  masukan.kanan = false;
  masukan.lompat = false;
}

const KUNCI = {
  ArrowLeft: "kiri", a: "kiri", A: "kiri",
  ArrowRight: "kanan", d: "kanan", D: "kanan",
  " ": "lompat", ArrowUp: "lompat", w: "lompat", W: "lompat"
};

/** Keyboard (untuk uji di komputer). Hanya aktif jika aktifFn() bernilai true. */
export function pasangKeyboard(aktifFn) {
  const turun = (e) => {
    const k = KUNCI[e.key];
    if (!k || !aktifFn()) return;
    e.preventDefault();
    masukan[k] = true;
  };
  const naik = (e) => { const k = KUNCI[e.key]; if (k) masukan[k] = false; };
  window.addEventListener("keydown", turun);
  window.addEventListener("keyup", naik);
  return () => { window.removeEventListener("keydown", turun); window.removeEventListener("keyup", naik); };
}

/** Tombol sentuh/mouse. Mengembalikan fungsi pelepas. */
export function pasangTombol(el, kunci) {
  const tekan = (e) => { e.preventDefault(); masukan[kunci] = true; el.classList.add("aktif"); };
  const lepas = (e) => { e.preventDefault(); masukan[kunci] = false; el.classList.remove("aktif"); };
  const tahan = (e) => e.preventDefault();
  el.addEventListener("pointerdown", tekan);
  ["pointerup", "pointercancel", "pointerleave"].forEach((n) => el.addEventListener(n, lepas));
  el.addEventListener("contextmenu", tahan);
  return () => {
    el.removeEventListener("pointerdown", tekan);
    ["pointerup", "pointercancel", "pointerleave"].forEach((n) => el.removeEventListener(n, lepas));
    el.removeEventListener("contextmenu", tahan);
  };
}
