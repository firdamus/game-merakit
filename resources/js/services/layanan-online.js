// resources/js/services/layanan-online.js
// Lapisan Layanan Data Full-Stack Laravel (REST API + Cache Offline localStorage)

(function () {
  const KUNCI_CACHE = (window.CONFIG && window.CONFIG.KUNCI_SERVER_PALSU) || "rakitpc_leaderboard_cache";
  const KUNCI_PLAYER_KEY = (window.CONFIG && window.CONFIG.KUNCI_PLAYER_KEY) || "rakitpc_player_key";

  function apiBase() {
    return (
      (window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.apiBase) ||
      (window.CONFIG && window.CONFIG.API_BASE) ||
      "/api"
    ).replace(/\/$/, "");
  }

  function authBase() {
    return (
      (window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.authBase) ||
      "/auth"
    ).replace(/\/$/, "");
  }

  function csrfToken() {
    if (window.LARAVEL_CONFIG && window.LARAVEL_CONFIG.csrfToken) {
      return window.LARAVEL_CONFIG.csrfToken;
    }
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta ? meta.getAttribute("content") || "" : "";
  }

  function perbaruiCsrfToken(tokenBaru) {
    if (!tokenBaru) return;
    if (window.LARAVEL_CONFIG) {
      window.LARAVEL_CONFIG.csrfToken = tokenBaru;
    }
    const meta = document.querySelector('meta[name="csrf-token"]');
    if (meta) meta.setAttribute("content", tokenBaru);
  }

  function headersJson() {
    const h = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    const token = csrfToken();
    if (token) h["X-CSRF-TOKEN"] = token;
    return h;
  }

  function ambilPlayerKey() {
    try {
      let key = localStorage.getItem(KUNCI_PLAYER_KEY);
      if (!key) {
        const rand = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        key = "plr_" + rand;
        localStorage.setItem(KUNCI_PLAYER_KEY, key);
      }
      return key;
    } catch (e) {
      return "plr_guest";
    }
  }

  function ambilCacheLeaderboard() {
    try {
      const raw = localStorage.getItem(KUNCI_CACHE);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function simpanCacheLeaderboard(jenjang, level, daftar) {
    try {
      const cache = ambilCacheLeaderboard();
      if (!cache[jenjang]) cache[jenjang] = {};
      cache[jenjang][level] = daftar;
      localStorage.setItem(KUNCI_CACHE, JSON.stringify(cache));
    } catch (e) {}
  }

  function aturPlayerKey(key) {
    try {
      if (key) localStorage.setItem(KUNCI_PLAYER_KEY, key);
      else localStorage.removeItem(KUNCI_PLAYER_KEY);
    } catch (e) {}
  }

  function ekstrakPesanError(json, status) {
    if (json && json.errors && typeof json.errors === "object") {
      const pertama = Object.values(json.errors)[0];
      if (Array.isArray(pertama) && pertama[0]) return pertama[0];
    }
    if (json && (json.message || json.pesan)) return json.message || json.pesan;
    return `Terjadi kendala pada server (${status}).`;
  }

  const LayananData = {
    ambilPlayerKey,
    aturPlayerKey,

    async daftarAkun({ namaPanggilan, username, password, jenjang, kelas }) {
      const res = await fetch(`${authBase()}/register`, {
        method: "POST",
        credentials: "same-origin",
        headers: headersJson(),
        body: JSON.stringify({
          nama_panggilan: namaPanggilan,
          username,
          password,
          jenjang,
          kelas,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (json.csrfToken) perbaruiCsrfToken(json.csrfToken);
      if (!res.ok) {
        throw new Error(ekstrakPesanError(json, res.status));
      }
      if (json.data && json.data.playerKey) {
        aturPlayerKey(json.data.playerKey);
      }
      return json;
    },

    async masukAkun({ username, password }) {
      const res = await fetch(`${authBase()}/login`, {
        method: "POST",
        credentials: "same-origin",
        headers: headersJson(),
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (json.csrfToken) perbaruiCsrfToken(json.csrfToken);
      if (!res.ok) {
        throw new Error(ekstrakPesanError(json, res.status));
      }
      if (json.data && json.data.playerKey) {
        aturPlayerKey(json.data.playerKey);
      }
      return json;
    },

    async keluarAkun() {
      try {
        const res = await fetch(`${authBase()}/logout`, {
          method: "POST",
          credentials: "same-origin",
          headers: headersJson(),
        });
        const json = await res.json().catch(() => ({}));
        if (json.csrfToken) perbaruiCsrfToken(json.csrfToken);
      } catch (e) {}
      aturPlayerKey(null);
    },

    cekOnline() {
      return typeof navigator !== "undefined" && typeof navigator.onLine === "boolean"
        ? navigator.onLine
        : true;
    },

    // 1. Kirim skor rekor baru ke backend Laravel (POST /api/leaderboard)
    async kirimSkor(jenjang, level, skorInfo) {
      if (!LayananData.cekOnline()) {
        throw new Error("Perangkat sedang offline. Skor dimasukkan ke antrean sinkronisasi.");
      }

      const res = await fetch(`${apiBase()}/leaderboard`, {
        method: "POST",
        credentials: "same-origin",
        headers: headersJson(),
        body: JSON.stringify({
          player_key: skorInfo.playerKey || ambilPlayerKey(),
          jenjang,
          level,
          nama: skorInfo.nama,
          avatar: skorInfo.avatar,
          kelas: skorInfo.kelas,
          skor: skorInfo.skor,
        }),
      });

      if (!res.ok) {
        throw new Error(`Gagal mengirim skor ke server (${res.status}).`);
      }

      return await res.json();
    },

    // 2. Ambil daftar papan peringkat dari backend Laravel (GET /api/leaderboard)
    async ambilPeringkat(jenjang, level) {
      if (!LayananData.cekOnline()) {
        const cache = ambilCacheLeaderboard();
        const daftar = (cache[jenjang] && cache[jenjang][level]) || [];
        return {
          online: false,
          catatan: "Mode offline: menampilkan data peringkat terakhir tersimpan.",
          daftar,
        };
      }

      try {
        const key = ambilPlayerKey();
        const url = `${apiBase()}/leaderboard?jenjang=${encodeURIComponent(jenjang)}&level=${encodeURIComponent(level)}&player_key=${encodeURIComponent(key)}`;
        const res = await fetch(url, {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const daftar = Array.isArray(data.daftar) ? data.daftar : [];
        simpanCacheLeaderboard(jenjang, level, daftar);

        return {
          online: true,
          sukses: true,
          sumber: data.sumber || "laravel_database",
          daftar,
        };
      } catch (err) {
        const cache = ambilCacheLeaderboard();
        const daftar = (cache[jenjang] && cache[jenjang][level]) || [];
        if (daftar.length > 0) {
          return {
            online: false,
            catatan: "Server tidak terjangkau: menampilkan cache terakhir.",
            daftar,
          };
        }
        throw err;
      }
    },

    // 3. Sinkronisasi profil, skor, dan progres mini game ke server Laravel
    async muatPemain(playerKey) {
      if (!LayananData.cekOnline()) return null;
      try {
        const key = playerKey || ambilPlayerKey();
        const res = await fetch(`${apiBase()}/player/${encodeURIComponent(key)}`, {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        if (!res.ok) return null;
        const json = await res.json();
        return json.ditemukan ? json.data : null;
      } catch (e) {
        return null;
      }
    },

    async simpanPemain(playerKey, dataPemain) {
      if (!LayananData.cekOnline() || !dataPemain) return false;
      try {
        const key = playerKey || ambilPlayerKey();
        const res = await fetch(`${apiBase()}/player/${encodeURIComponent(key)}`, {
          method: "PUT",
          credentials: "same-origin",
          headers: headersJson(),
          body: JSON.stringify({
            profil: dataPemain.profil,
            pengaturan: dataPemain.pengaturan,
            skor: dataPemain.skor,
            game: dataPemain.game || null,
          }),
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    },

    // 4. Mengetahui status antrean sinkronisasi
    ambilStatusSinkron(antrean) {
      if (!antrean || antrean.length === 0) {
        return { total: 0, menunggu: 0, tersinkron: 0 };
      }
      const menunggu = antrean.filter((item) => item.status === "menunggu").length;
      const tersinkron = antrean.filter((item) => item.status === "tersinkron").length;
      return { total: antrean.length, menunggu, tersinkron };
    },
  };

  window.LayananData = LayananData;
})();
