// src/games/boni/suara.js - efek suara sederhana tanpa berkas audio (Web Audio API).
let ac = null;

export function bunyi(frek, durasi, tipe, vol, akhir, volumeEfek) {
  try {
    const v = vol * (typeof volumeEfek === "number" ? volumeEfek : 0.8);
    if (v <= 0.0005) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = ac || new AC();
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator();
    const g = ac.createGain();
    const t = ac.currentTime;
    o.type = tipe;
    o.frequency.setValueAtTime(frek, t);
    if (akhir) o.frequency.exponentialRampToValueAtTime(akhir, t + durasi);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + durasi);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + durasi);
  } catch (e) { /* suara hanya pelengkap */ }
}
