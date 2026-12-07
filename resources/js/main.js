// resources/js/main.js - titik masuk aplikasi Full-Stack Laravel.
// Urutan import penting: config & data harus siap sebelum app.js dijalankan.

import "./config/config.js";
import "./data/materi-smp.js";
import "./data/materi-sma.js";
import "./data/soal-smp.js";
import "./data/soal-sma.js";
import "./data/materi-buku.js";
import "./data/soal-buku.js";
import "./data/materi-video.js";
import "./services/layanan-online.js";

import "./app.js";
