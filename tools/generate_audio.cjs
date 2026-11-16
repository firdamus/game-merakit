// tools/generate_audio.cjs
// Script pembuat berkas audio WAV/MP3 sintetis bertema musik gaming elektronik 128 BPM
const fs = require('fs');
const path = require('path');

const sampleRate = 44100;
const bpm = 128;
const beatDur = 60 / bpm; // 0.46875s per beat
const totalBars = 8;
const totalBeats = totalBars * 4;
const totalDuration = totalBeats * beatDur; // ~15 detik, loop mulus
const totalSamples = Math.floor(sampleRate * totalDuration);

const leftChannel = new Float32Array(totalSamples);
const rightChannel = new Float32Array(totalSamples);

// Generator Suara:
// 1. KICK DRUM (Setiap ketukan 1, 2, 3, 4)
for (let b = 0; b < totalBeats; b++) {
  const startSample = Math.floor(b * beatDur * sampleRate);
  const durSamples = Math.floor(0.25 * sampleRate);
  for (let i = 0; i < durSamples && startSample + i < totalSamples; i++) {
    const t = i / sampleRate;
    const freq = 140 * Math.exp(-t * 22) + 40;
    const amp = Math.exp(-t * 14) * 0.7;
    const val = Math.sin(2 * Math.PI * freq * t) * amp;
    leftChannel[startSample + i] += val;
    rightChannel[startSample + i] += val;
  }
}

// 2. SNARE / CLAP (Ketukan 2 dan 4)
for (let b = 0; b < totalBeats; b++) {
  if (b % 2 === 1) { // beat 2 & 4
    const startSample = Math.floor(b * beatDur * sampleRate);
    const durSamples = Math.floor(0.2 * sampleRate);
    for (let i = 0; i < durSamples && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const noise = (Math.random() * 2 - 1) * Math.exp(-t * 18) * 0.35;
      const tone = Math.sin(2 * Math.PI * 180 * t) * Math.exp(-t * 25) * 0.3;
      const val = noise + tone;
      leftChannel[startSample + i] += val;
      rightChannel[startSample + i] += val;
    }
  }
}

// 3. HI-HAT (Offbeat & 16th notes)
for (let step = 0; step < totalBeats * 4; step++) {
  const isOffbeat = step % 4 === 2;
  const isSixteenth = step % 2 === 1;
  if (isOffbeat || isSixteenth) {
    const startSample = Math.floor((step * beatDur / 4) * sampleRate);
    const durSamples = Math.floor((isOffbeat ? 0.08 : 0.04) * sampleRate);
    const volume = isOffbeat ? 0.22 : 0.12;
    for (let i = 0; i < durSamples && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const noise = (Math.random() * 2 - 1) * Math.exp(-t * 45) * volume;
      leftChannel[startSample + i] += noise * 0.9;
      rightChannel[startSample + i] += noise * 1.1;
    }
  }
}

// 4. BASSLINE (Akord progresif: Am - F - C - G)
const rootFreqs = [
  110.0, // A2 (bar 1-2)
  87.31, // F2 (bar 3-4)
  130.81, // C3 (bar 5-6)
  98.0   // G2 (bar 7-8)
];

for (let bar = 0; bar < totalBars; bar++) {
  const chordIdx = Math.floor(bar / 2) % 4;
  const root = rootFreqs[chordIdx];
  const barStartSample = Math.floor(bar * 4 * beatDur * sampleRate);

  // 8 nada bass per bar
  for (let note = 0; note < 8; note++) {
    const noteStart = barStartSample + Math.floor(note * (beatDur / 2) * sampleRate);
    const noteDur = Math.floor((beatDur / 2) * 0.85 * sampleRate);
    const freq = note % 4 === 3 ? root * 1.5 : root; // Variasi fifth

    for (let i = 0; i < noteDur && noteStart + i < totalSamples; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 5) * 0.4;
      // Sawtooth wave sintetis
      const saw = 2 * ((freq * t) % 1) - 1;
      const val = saw * env;
      leftChannel[noteStart + i] += val;
      rightChannel[noteStart + i] += val;
    }
  }
}

// 5. SYNTH CHORD ARPEGGIO & MELODI ENERJIK
// Progresi akord Am (A C E), F (F A C), C (C E G), G (G B D)
const chordArps = [
  [440.0, 523.25, 659.25, 880.0],   // Am
  [349.23, 440.0, 523.25, 698.46],  // F
  [523.25, 659.25, 783.99, 1046.5], // C
  [392.0, 493.88, 587.33, 783.99]   // G
];

for (let bar = 0; bar < totalBars; bar++) {
  const chordIdx = Math.floor(bar / 2) % 4;
  const arpNotes = chordArps[chordIdx];
  const barStart = Math.floor(bar * 4 * beatDur * sampleRate);

  // 16 nada arpeggio per bar
  for (let step = 0; step < 16; step++) {
    const noteStart = barStart + Math.floor((step * beatDur / 4) * sampleRate);
    const noteDur = Math.floor((beatDur / 4) * 0.9 * sampleRate);
    const freq = arpNotes[step % arpNotes.length];

    for (let i = 0; i < noteDur && noteStart + i < totalSamples; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 12) * 0.28;
      // Pulse wave harmonik cerah
      const pulse = Math.sin(2 * Math.PI * freq * t) + 0.5 * Math.sin(4 * Math.PI * freq * t);
      const panL = 0.5 + 0.3 * Math.sin(step);
      const panR = 1.0 - panL;

      leftChannel[noteStart + i] += pulse * env * panL;
      rightChannel[noteStart + i] += pulse * env * panR;
    }
  }
}

// 6. SUARA EFEK KLIK (klik.mp3)
const klikSamplesCount = Math.floor(sampleRate * 0.12);
const klikBuffer = new Float32Array(klikSamplesCount);
for (let i = 0; i < klikSamplesCount; i++) {
  const t = i / sampleRate;
  const freq = 1200 * Math.exp(-t * 40) + 300;
  const env = Math.exp(-t * 35) * 0.5;
  klikBuffer[i] = Math.sin(2 * Math.PI * freq * t) * env;
}

// FUNGSI MEMBUAT BERKAS WAV PCM 16-BIT STEREO
function createWavBuffer(left, right, sampleRate) {
  const numChannels = 2;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = left.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);

  // fmt chunk
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // Chunk size
  buffer.writeUInt16LE(1, 20);  // PCM format
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);

  // data chunk
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  // Write samples with limiter
  let offset = 44;
  for (let i = 0; i < left.length; i++) {
    // Normalisasi & Soft Clipper
    let sL = Math.max(-1, Math.min(1, left[i] * 0.85));
    let sR = Math.max(-1, Math.min(1, right[i] * 0.85));

    const intL = Math.floor(sL < 0 ? sL * 32768 : sL * 32767);
    const intR = Math.floor(sR < 0 ? sR * 32768 : sR * 32767);

    buffer.writeInt16LE(intL, offset);
    buffer.writeInt16LE(intR, offset + 2);
    offset += 4;
  }

  return buffer;
}

function createMonoWavBuffer(mono, sampleRate) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = mono.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < mono.length; i++) {
    let s = Math.max(-1, Math.min(1, mono[i]));
    const intSample = Math.floor(s < 0 ? s * 32768 : s * 32767);
    buffer.writeInt16LE(intSample, offset);
    offset += 2;
  }
  return buffer;
}

// Hasil ditulis ke tools/output/ (BUKAN ke public/) supaya tidak menimpa audio yang sedang dipakai.
// Salin manual ke public/assets/audio/ bila memang ingin memakai audio sintetis ini.
const wavBacksound = createWavBuffer(leftChannel, rightChannel, sampleRate);
const wavKlik = createMonoWavBuffer(klikBuffer, sampleRate);

const outDir = path.join(__dirname, 'output');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'backsound-sintetis.wav'), wavBacksound);
fs.writeFileSync(path.join(outDir, 'klik-sintetis.wav'), wavKlik);
console.log('Berhasil membuat audio sintetis di tools/output/');
