// resources/js/games/musik.js
// Mesin musik latar (backsound) khusus untuk masing-masing dari 6 mini game.
// Menggunakan Web Audio API multi-suara (melodi + bass + aksen ritme) agar
// setiap mini game punya nuansa unik tanpa ketergantungan berkas MP3 eksternal.

const NADA = {
  _: 0,
  A2: 110.0, Bb2: 116.54, B2: 123.47,
  C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, Bb5: 932.33, B5: 987.77, C6: 1046.5
};

// 6 lagu unik (16 langkah per bar / 2 bar loop), karakter musik sesuai tema game
const LAGU_GAME = {
  // 1. Boni Run: Ceria & petualangan platformer 8-bit (C Mayor)
  boni: {
    bpm: 144,
    tipeMelodi: "square",
    tipeBass: "triangle",
    volMelodi: 0.055,
    volBass: 0.085,
    melodi: [
      "E5", "_", "G5", "C6", "A5", "_", "G5", "_",
      "E5", "G5", "A5", "G5", "E5", "D5", "C5", "_",
      "F5", "_", "A5", "G5", "E5", "_", "C5", "_",
      "D5", "E5", "F5", "G5", "E5", "D5", "C5", "_"
    ],
    bass: [
      "C3", "_", "G3", "_", "F3", "_", "C3", "_",
      "A2", "_", "E3", "_", "G3", "_", "C3", "_",
      "F3", "_", "C3", "_", "C3", "_", "A2", "_",
      "D3", "_", "G3", "_", "C3", "G3", "C3", "_"
    ]
  },

  // 2. Rakit PC Virtual: Synth-tech futuristik & fokus merakit (A Minor)
  rakit: {
    bpm: 118,
    tipeMelodi: "triangle",
    tipeBass: "sawtooth",
    volMelodi: 0.075,
    volBass: 0.045,
    melodi: [
      "A4", "C5", "E5", "_", "G5", "E5", "D5", "_",
      "C5", "_", "E5", "A5", "G5", "_", "E5", "_",
      "F4", "A4", "C5", "_", "E5", "C5", "D5", "_",
      "E5", "_", "D5", "C5", "B4", "_", "A4", "_"
    ],
    bass: [
      "A2", "_", "A2", "E3", "A2", "_", "G3", "_",
      "C3", "_", "C3", "G3", "C3", "_", "E3", "_",
      "F3", "_", "F3", "C3", "D3", "_", "A3", "_",
      "E3", "_", "E3", "B2", "A2", "_", "E3", "_"
    ]
  },

  // 3. Susun Urutan Langkah: Ceria & ritmis seperti puzzle marimba (G Mayor)
  urutan: {
    bpm: 114,
    tipeMelodi: "sine",
    tipeBass: "triangle",
    volMelodi: 0.095,
    volBass: 0.07,
    melodi: [
      "G4", "B4", "D5", "_", "G5", "_", "D5", "B4",
      "A4", "C5", "E5", "_", "D5", "_", "B4", "_",
      "C5", "E5", "G5", "_", "Fs5", "D5", "B4", "_",
      "A4", "B4", "C5", "D5", "B4", "_", "G4", "_"
    ],
    bass: [
      "G3", "_", "D3", "_", "G3", "_", "D3", "_",
      "C3", "_", "G3", "_", "D3", "_", "G3", "_",
      "C3", "_", "G3", "_", "D3", "_", "B2", "_",
      "A2", "_", "D3", "_", "G3", "_", "D3", "_"
    ]
  },

  // 4. Pasangkan Kartu: Santai, manis & fokus memori (F Mayor)
  kartu: {
    bpm: 102,
    tipeMelodi: "triangle",
    tipeBass: "sine",
    volMelodi: 0.08,
    volBass: 0.09,
    melodi: [
      "F4", "_", "A4", "C5", "_", "D5", "C5", "_",
      "Bb4", "_", "A4", "G4", "_", "A4", "F4", "_",
      "C5", "_", "A4", "F4", "_", "G4", "A4", "_",
      "Bb4", "C5", "A4", "_", "G4", "_", "F4", "_"
    ],
    bass: [
      "F3", "_", "_", "C3", "F3", "_", "_", "C3",
      "Bb2", "_", "_", "F3", "C3", "_", "_", "G3",
      "A2", "_", "_", "E3", "D3", "_", "_", "A2",
      "Bb2", "_", "C3", "_", "F3", "_", "C3", "_"
    ]
  },

  // 5. Detektif Error: Misterius & investigasi ala agen rahasia (D Minor)
  detektif: {
    bpm: 108,
    tipeMelodi: "triangle",
    tipeBass: "square",
    volMelodi: 0.075,
    volBass: 0.038,
    melodi: [
      "D4", "_", "F4", "_", "A4", "Ab4", "G4", "_",
      "F4", "_", "E4", "D4", "_", "_", "A4", "_",
      "Bb4", "_", "A4", "_", "G4", "F4", "E4", "_",
      "D4", "F4", "E4", "Cs4", "D4", "_", "_", "_"
    ],
    bass: [
      "D3", "_", "D3", "_", "A2", "_", "Bb2", "_",
      "A2", "_", "G3", "_", "F3", "E3", "D3", "_",
      "G3", "_", "G3", "_", "D3", "_", "A2", "_",
      "Bb2", "_", "A2", "_", "D3", "_", "A2", "_"
    ]
  },

  // 6. Kilat Benar/Salah: Cepat, memacu adrenalin ala kuis arcade (E Minor)
  kilat: {
    bpm: 156,
    tipeMelodi: "square",
    tipeBass: "sawtooth",
    volMelodi: 0.052,
    volBass: 0.045,
    melodi: [
      "E5", "G5", "B5", "G5", "E5", "B4", "E5", "_",
      "D5", "Fs5", "A5", "Fs5", "D5", "A4", "D5", "_",
      "C5", "E5", "G5", "E5", "B4", "D5", "Fs5", "_",
      "E5", "G5", "A5", "B5", "G5", "Fs5", "E5", "_"
    ],
    bass: [
      "E3", "E3", "B2", "E3", "E3", "E3", "G3", "_",
      "D3", "D3", "A2", "D3", "D3", "D3", "Fs3", "_",
      "C3", "C3", "G3", "C3", "B2", "B2", "Fs3", "_",
      "E3", "G3", "A3", "B2", "E3", "_", "B2", "_"
    ]
  }
};

let audioCtx = null;
let timerId = null;
let gameAktif = null;
let langkah = 0;
let getterVolume = () => 0.6;
let dijedaTab = false;

function pastikanCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function mainkanNot(ctx, frek, tipe, gainMaks, durasi) {
  if (!frek || gainMaks <= 0.0004) return;
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = tipe;
    osc.frequency.setValueAtTime(frek, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gainMaks, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + durasi);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + durasi + 0.02);
  } catch (e) {}
}

function detak() {
  if (!gameAktif || dijedaTab || document.hidden) return;
  const vol = Number(getterVolume());
  if (!Number.isFinite(vol) || vol <= 0) return;

  const lagu = LAGU_GAME[gameAktif];
  if (!lagu) return;
  const ctx = pastikanCtx();
  if (!ctx) return;

  const idx = langkah % lagu.melodi.length;
  const durasiLangkah = 60 / lagu.bpm / 2;

  const frekM = NADA[lagu.melodi[idx]] || 0;
  const frekB = NADA[lagu.bass[idx]] || 0;

  if (frekM) mainkanNot(ctx, frekM, lagu.tipeMelodi, lagu.volMelodi * vol, durasiLangkah * 0.92);
  if (frekB) mainkanNot(ctx, frekB, lagu.tipeBass, lagu.volBass * vol, durasiLangkah * 1.15);

  langkah = (langkah + 1) % lagu.melodi.length;
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    dijedaTab = document.hidden;
  });
}

/** Mulai backsound khas untuk mini game tertentu. */
export function mulaiMusikGame(gameId, ambilVolume) {
  if (!LAGU_GAME[gameId]) {
    hentikanMusikGame();
    return;
  }
  if (typeof ambilVolume === "function") getterVolume = ambilVolume;
  if (gameAktif === gameId && timerId) return;

  hentikanMusikGame();
  gameAktif = gameId;
  langkah = 0;
  dijedaTab = document.hidden;

  const lagu = LAGU_GAME[gameId];
  const intervalMs = Math.round((60 / lagu.bpm / 2) * 1000);

  detak();
  timerId = setInterval(detak, intervalMs);
}

/** Hentikan backsound mini game. */
export function hentikanMusikGame() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  gameAktif = null;
}

export function sedangMainMusikGame() {
  return Boolean(gameAktif);
}
