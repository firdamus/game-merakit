// resources/js/ui/animasi-pesawat.js
// Animasi latar belakang halaman login: pertempuran pesawat tempur saling
// tembak-menembak dari kejauhan mendekat, lengkap dengan peluru laser/tracer,
// rudal, efek kerusakan asap, dan ledakan hancur berkeping-keping.

export function buatAnimasiPesawat(canvas) {
  if (!canvas) {
    return { mulai() {}, hentikan() {} };
  }

  const ctx = canvas.getContext("2d");
  let rafId = null;
  let aktif = false;
  let lebar = 0;
  let tinggi = 0;
  let dpr = 1;
  let waktuLalu = 0;
  let timerSpawn = 0;

  const awan = [];
  const bintang = [];
  const pesawat = [];
  const peluru = [];
  const partikel = [];
  const ledakan = [];
  const serpihan = [];

  const kurangiGerak =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function acak(min, max) {
    return min + Math.random() * (max - min);
  }

  function aturUkuran() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    lebar = window.innerWidth || canvas.clientWidth || 800;
    tinggi = window.innerHeight || canvas.clientHeight || 600;
    canvas.width = Math.round(lebar * dpr);
    canvas.height = Math.round(tinggi * dpr);
    canvas.style.width = lebar + "px";
    canvas.style.height = tinggi + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function inisialisasiLangit() {
    bintang.length = 0;
    awan.length = 0;
    for (let i = 0; i < 42; i++) {
      bintang.push({
        x: Math.random() * lebar,
        y: Math.random() * tinggi * 0.72,
        r: acak(0.6, 1.8),
        a: acak(0.18, 0.65),
        kedip: acak(0, Math.PI * 2),
      });
    }
    for (let i = 0; i < 8; i++) {
      awan.push({
        x: acak(-120, lebar + 120),
        y: acak(tinggi * 0.1, tinggi * 0.88),
        rx: acak(90, 230),
        ry: acak(28, 68),
        vx: acak(8, 22) * (Math.random() < 0.5 ? 1 : -1),
        a: acak(0.04, 0.11),
      });
    }
  }

  // Spawn pesawat dari titik jauh (horizon) lalu terbang mendekat ke kamera
  function spawnPesawat(timPaksa) {
    const tim = timPaksa || (Math.random() < 0.5 ? "biru" : "merah");
    const dariKiri = tim === "biru" ? Math.random() < 0.75 : Math.random() < 0.25;

    // Titik awal jauh di area tengah-atas horizon agar terlihat datang dari kejauhan
    const xAwal = dariKiri
      ? acak(lebar * 0.12, lebar * 0.48)
      : acak(lebar * 0.52, lebar * 0.88);
    const yAwal = acak(tinggi * 0.14, tinggi * 0.56);

    // Arah terbang melintas sambil mendekat
    const sudut = dariKiri ? acak(-0.42, 0.52) : Math.PI + acak(-0.52, 0.42);
    const kecepatan = acak(95, 165);

    pesawat.push({
      id: Math.random().toString(36).slice(2),
      tim, // "biru" (sekutu) vs "merah" (musuh)
      x: xAwal,
      y: yAwal,
      z: acak(0.16, 0.34), // kecil di kejauhan -> membesar mendekat
      vz: acak(0.16, 0.29),
      sudut,
      kecepatan,
      belok: acak(-0.32, 0.32),
      hp: Math.random() < 0.6 ? 2 : 3,
      cooldownTembak: acak(0.35, 1.15),
      kilatMoncong: 0,
      jejak: [],
      rusakTimer: 0,
    });
  }

  function tembakPeluru(p, target) {
    const dx = target.x - p.x;
    const dy = target.y - p.y;
    const jarak = Math.hypot(dx, dy) || 1;
    const arah = Math.atan2(dy, dx) + acak(-0.06, 0.06);
    const laju = 480 + p.z * 260;
    const rudal = Math.random() < 0.26;
    const skala = Math.max(0.24, p.z);

    // Posisi keluar dari sayap / moncong pesawat
    const ox = Math.cos(p.sudut) * 18 * skala;
    const oy = Math.sin(p.sudut) * 18 * skala;

    peluru.push({
      tim: p.tim,
      x: p.x + ox,
      y: p.y + oy,
      vx: Math.cos(arah) * (rudal ? laju * 0.72 : laju),
      vy: Math.sin(arah) * (rudal ? laju * 0.72 : laju),
      z: p.z,
      vz: ((target.z - p.z) / Math.max(0.25, jarak / laju)) * 0.9,
      rudal,
      targetId: rudal ? target.id : null,
      umur: 0,
      maksUmur: rudal ? 2.2 : 1.35,
    });

    p.kilatMoncong = 0.09;
  }

  function buatPercikanKena(x, y, z, tim) {
    const skala = Math.max(0.35, z);
    const warnaUtama = tim === "biru" ? "#7ffbe8" : "#ff9b42";
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = acak(45, 190) * skala;
      partikel.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: acak(1.6, 3.6) * skala,
        warna: Math.random() < 0.5 ? "#fff4b8" : warnaUtama,
        umur: 0,
        maksUmur: acak(0.22, 0.48),
        gravitasi: 40,
      });
    }
  }

  function buatLedakanPesawat(p) {
    const skala = Math.max(0.42, p.z);

    // Gelombang kejut + kilat cahaya inti ledakan
    ledakan.push({
      x: p.x,
      y: p.y,
      skala,
      umur: 0,
      maksUmur: 0.95,
    });

    // Bola api & percikan bara
    const jumlahApi = Math.round(28 + skala * 20);
    for (let i = 0; i < jumlahApi; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = acak(30, 240) * skala;
      const tipe = Math.random();
      let warna = "#ff6b1a";
      if (tipe < 0.25) warna = "#fff8cf";
      else if (tipe < 0.55) warna = "#ffd036";
      else if (tipe > 0.82) warna = "#3d4654"; // asap gelap ledakan

      partikel.push({
        x: p.x + acak(-6, 6) * skala,
        y: p.y + acak(-6, 6) * skala,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: (tipe > 0.82 ? acak(7, 16) : acak(2.5, 8)) * skala,
        warna,
        asap: tipe > 0.82,
        umur: 0,
        maksUmur: tipe > 0.82 ? acak(0.85, 1.55) : acak(0.35, 0.85),
        gravitasi: tipe > 0.82 ? -18 : 75,
      });
    }

    // Serpihan badan & sayap pesawat yang hancur dan jatuh berputar
    const warnaBodi = p.tim === "biru" ? "#56b7d4" : "#d95b43";
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = acak(60, 210) * skala;
      serpihan.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * spd + Math.cos(p.sudut) * 40,
        vy: Math.sin(a) * spd + Math.sin(p.sudut) * 40 - 25,
        rot: Math.random() * Math.PI * 2,
        vrot: acak(-9, 9),
        w: acak(6, 15) * skala,
        h: acak(3, 7) * skala,
        warna: i % 2 === 0 ? warnaBodi : "#2c3847",
        umur: 0,
        maksUmur: acak(1.0, 1.8),
      });
    }
  }

  function perbarui(dt) {
    // Gerakkan awan perlahan
    for (const a of awan) {
      a.x += a.vx * dt;
      if (a.x - a.rx > lebar + 120) a.x = -a.rx - 100;
      if (a.x + a.rx < -120) a.x = lebar + a.rx + 100;
    }

    // Jaga jumlah pesawat di langit (7 - 9 unit saling bertempur)
    timerSpawn -= dt;
    if (pesawat.length < 8 && timerSpawn <= 0) {
      const jmlBiru = pesawat.filter((p) => p.tim === "biru").length;
      const jmlMerah = pesawat.length - jmlBiru;
      spawnPesawat(jmlBiru <= jmlMerah ? "biru" : "merah");
      timerSpawn = acak(0.35, 0.85);
    }

    // Update pesawat
    for (let i = pesawat.length - 1; i >= 0; i--) {
      const p = pesawat[i];

      // Cari musuh terdekat untuk sedikit mengejar / menembak
      let target = null;
      let jarakMin = Infinity;
      for (const lain of pesawat) {
        if (lain.tim === p.tim) continue;
        const d = Math.hypot(lain.x - p.x, lain.y - p.y);
        if (d < jarakMin) {
          jarakMin = d;
          target = lain;
        }
      }

      if (target && jarakMin < Math.max(lebar, tinggi) * 0.72) {
        const sudutKeTarget = Math.atan2(target.y - p.y, target.x - p.x);
        let beda = sudutKeTarget - p.sudut;
        while (beda > Math.PI) beda -= Math.PI * 2;
        while (beda < -Math.PI) beda += Math.PI * 2;
        p.sudut += Math.max(-0.9, Math.min(0.9, beda)) * dt * 0.95;

        // Tembak jika musuh cukup di depan atau dalam jangkauan
        p.cooldownTembak -= dt;
        if (p.cooldownTembak <= 0 && Math.abs(beda) < 0.85 && p.z > 0.22 && p.z < 1.25) {
          tembakPeluru(p, target);
          p.cooldownTembak = acak(0.42, 1.05);
        }
      } else {
        p.sudut += p.belok * dt;
      }

      // Pesawat terbang dari kejauhan mendekat (z bertambah -> makin besar & cepat)
      p.z += p.vz * dt;
      const lajuLayar = p.kecepatan * (0.45 + p.z * 1.15);
      p.x += Math.cos(p.sudut) * lajuLayar * dt;
      p.y += Math.sin(p.sudut) * lajuLayar * dt;
      if (p.kilatMoncong > 0) p.kilatMoncong -= dt;

      // Jejak uap tipis (contrail)
      p.jejak.push({ x: p.x, y: p.y, z: p.z });
      if (p.jejak.length > 16) p.jejak.shift();

      // Jika sudah kena tembak (HP = 1), keluarkan asap & percikan api dari ekor
      if (p.hp === 1) {
        p.rusakTimer -= dt;
        if (p.rusakTimer <= 0) {
          p.rusakTimer = 0.045;
          partikel.push({
            x: p.x - Math.cos(p.sudut) * 14 * p.z,
            y: p.y - Math.sin(p.sudut) * 14 * p.z,
            vx: acak(-15, 15),
            vy: acak(-15, 15),
            r: acak(3.5, 7) * p.z,
            warna: Math.random() < 0.35 ? "#ff7b29" : "#4b5563",
            asap: true,
            umur: 0,
            maksUmur: acak(0.45, 0.8),
            gravitasi: -12,
          });
        }
      }

      // Hapus pesawat yang sudah lewat dekat kamera atau keluar jauh dari layar
      const margin = 170;
      if (
        p.z > 1.55 ||
        p.x < -margin ||
        p.x > lebar + margin ||
        p.y < -margin ||
        p.y > tinggi + margin
      ) {
        pesawat.splice(i, 1);
      }
    }

    // Update peluru & cek tumbukan
    for (let i = peluru.length - 1; i >= 0; i--) {
      const b = peluru[i];
      b.umur += dt;

      // Rudal sedikit melengkung mengikuti target
      if (b.rudal && b.targetId) {
        const tgt = pesawat.find((p) => p.id === b.targetId);
        if (tgt) {
          const arahTarget = Math.atan2(tgt.y - b.y, tgt.x - b.x);
          const spd = Math.hypot(b.vx, b.vy) || 350;
          const arahKini = Math.atan2(b.vy, b.vx);
          let beda = arahTarget - arahKini;
          while (beda > Math.PI) beda -= Math.PI * 2;
          while (beda < -Math.PI) beda += Math.PI * 2;
          const arahBaru = arahKini + Math.max(-2.6 * dt, Math.min(2.6 * dt, beda));
          b.vx = Math.cos(arahBaru) * spd;
          b.vy = Math.sin(arahBaru) * spd;
        }
        // Asap kecil rudal
        if (Math.random() < 0.65) {
          partikel.push({
            x: b.x,
            y: b.y,
            vx: acak(-10, 10),
            vy: acak(-10, 10),
            r: acak(1.6, 3.4) * Math.max(0.3, b.z),
            warna: "rgba(226, 232, 240, 0.55)",
            asap: true,
            umur: 0,
            maksUmur: 0.35,
            gravitasi: 0,
          });
        }
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z = Math.max(0.12, b.z + b.vz * dt);

      let kena = false;
      for (let j = pesawat.length - 1; j >= 0; j--) {
        const p = pesawat[j];
        if (p.tim === b.tim) continue;
        const radiusKena = 19 * Math.max(0.35, p.z);
        if (Math.hypot(p.x - b.x, p.y - b.y) <= radiusKena) {
          kena = true;
          p.hp -= b.rudal ? 2 : 1;
          if (p.hp <= 0) {
            buatLedakanPesawat(p);
            pesawat.splice(j, 1);
          } else {
            buatPercikanKena(b.x, b.y, p.z, b.tim);
          }
          break;
        }
      }

      if (
        kena ||
        b.umur >= b.maksUmur ||
        b.x < -80 ||
        b.x > lebar + 80 ||
        b.y < -80 ||
        b.y > tinggi + 80
      ) {
        peluru.splice(i, 1);
      }
    }

    // Update partikel api/asap
    for (let i = partikel.length - 1; i >= 0; i--) {
      const q = partikel[i];
      q.umur += dt;
      if (q.umur >= q.maksUmur) {
        partikel.splice(i, 1);
        continue;
      }
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.vy += q.gravitasi * dt;
      q.vx *= 1 - dt * 1.4;
      if (q.asap) q.r += dt * 10;
    }

    // Update serpihan pesawat yang hancur
    for (let i = serpihan.length - 1; i >= 0; i--) {
      const s = serpihan[i];
      s.umur += dt;
      if (s.umur >= s.maksUmur) {
        serpihan.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 155 * dt;
      s.rot += s.vrot * dt;

      if (Math.random() < 0.35) {
        partikel.push({
          x: s.x,
          y: s.y,
          vx: acak(-12, 12),
          vy: acak(-12, 12),
          r: acak(1.5, 3.2),
          warna: Math.random() < 0.45 ? "#ff922b" : "#475569",
          asap: true,
          umur: 0,
          maksUmur: 0.35,
          gravitasi: -10,
        });
      }
    }

    // Update gelombang ledakan
    for (let i = ledakan.length - 1; i >= 0; i--) {
      ledakan[i].umur += dt;
      if (ledakan[i].umur >= ledakan[i].maksUmur) {
        ledakan.splice(i, 1);
      }
    }
  }

  function gambarPesawat(p) {
    const s = Math.max(0.22, p.z);
    const adalahBiru = p.tim === "biru";

    // Jejak uap di belakang sayap
    if (p.jejak.length > 2) {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < p.jejak.length; i++) {
        const pt = p.jejak[i];
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = adalahBiru
        ? `rgba(125, 245, 255, ${0.14 * Math.min(1, s)})`
        : `rgba(255, 165, 115, ${0.14 * Math.min(1, s)})`;
      ctx.lineWidth = Math.max(1, 2.2 * s);
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.sudut);
    ctx.scale(s, s);

    // Cahaya afterburner jet di ekor
    const panjangApi = 13 + Math.random() * 10;
    const gradApi = ctx.createLinearGradient(-16, 0, -16 - panjangApi, 0);
    gradApi.addColorStop(0, "#ffffff");
    gradApi.addColorStop(0.35, adalahBiru ? "#38e8ff" : "#ffb347");
    gradApi.addColorStop(1, "rgba(255, 90, 0, 0)");

    ctx.fillStyle = gradApi;
    ctx.beginPath();
    ctx.moveTo(-15, -3.6);
    ctx.lineTo(-15 - panjangApi, 0);
    ctx.lineTo(-15, 3.6);
    ctx.closePath();
    ctx.fill();

    // Siluet badan & sayap pesawat tempur modern (delta wing + twin tail)
    ctx.fillStyle = adalahBiru ? "#8ad8eb" : "#e3725b";
    ctx.strokeStyle = adalahBiru ? "#e0fbff" : "#ffd6c9";
    ctx.lineWidth = 1.1;

    ctx.beginPath();
    ctx.moveTo(24, 0); // hidung lancip
    ctx.lineTo(8, -4.5);
    ctx.lineTo(-3, -20); // ujung sayap kiri
    ctx.lineTo(-10, -18);
    ctx.lineTo(-8, -5.5);
    ctx.lineTo(-17, -10.5); // sirip ekor kiri
    ctx.lineTo(-20, -8);
    ctx.lineTo(-15, -2.5);
    ctx.lineTo(-15, 2.5);
    ctx.lineTo(-20, 8);
    ctx.lineTo(-17, 10.5); // sirip ekor kanan
    ctx.lineTo(-8, 5.5);
    ctx.lineTo(-10, 18);
    ctx.lineTo(-3, 20); // ujung sayap kanan
    ctx.lineTo(8, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Garis sayap & kokpit kaca
    ctx.fillStyle = adalahBiru ? "#144963" : "#4f1c18";
    ctx.beginPath();
    ctx.ellipse(8.5, 0, 5.8, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = adalahBiru ? "#a5f3fc" : "#fde68a";
    ctx.beginPath();
    ctx.ellipse(9.5, -0.5, 2.6, 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    // Kilatan moncong saat menembak
    if (p.kilatMoncong > 0) {
      ctx.fillStyle = adalahBiru ? "#c4fff9" : "#ffe082";
      ctx.beginPath();
      ctx.arc(24, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function gambar(waktu) {
    // 1. Langit senja/malam udara (cerah di horizon, dalam di atas)
    const gradLangit = ctx.createLinearGradient(0, 0, 0, tinggi);
    gradLangit.addColorStop(0, "#081426");
    gradLangit.addColorStop(0.48, "#122b44");
    gradLangit.addColorStop(0.82, "#1f4b5e");
    gradLangit.addColorStop(1, "#2f6b75");
    ctx.fillStyle = gradLangit;
    ctx.fillRect(0, 0, lebar, tinggi);

    // 2. Bintang halus di langit atas
    for (const st of bintang) {
      const a = st.a * (0.65 + 0.35 * Math.sin(waktu * 0.002 + st.kedip));
      ctx.fillStyle = `rgba(224, 247, 255, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Lapisan awan melayang
    for (const a of awan) {
      const gradAwan = ctx.createRadialGradient(a.x, a.y, 4, a.x, a.y, a.rx);
      gradAwan.addColorStop(0, `rgba(205, 238, 245, ${a.a})`);
      gradAwan.addColorStop(1, "rgba(205, 238, 245, 0)");
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.scale(1, a.ry / a.rx);
      ctx.fillStyle = gradAwan;
      ctx.beginPath();
      ctx.arc(0, 0, a.rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Urutkan pesawat dari jauh ke dekat (z kecil dulu) agar perspektif realistis
    const urut = [...pesawat].sort((a, b) => a.z - b.z);
    for (const p of urut) {
      gambarPesawat(p);
    }

    // 5. Peluru laser / tracer & rudal
    for (const b of peluru) {
      const s = Math.max(0.3, b.z);
      const sudut = Math.atan2(b.vy, b.vx);
      const panjang = (b.rudal ? 14 : 22) * s;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(sudut);
      ctx.lineCap = "round";

      if (b.rudal) {
        ctx.strokeStyle = "#fff7cc";
        ctx.lineWidth = Math.max(2, 3.2 * s);
        ctx.beginPath();
        ctx.moveTo(-panjang, 0);
        ctx.lineTo(4, 0);
        ctx.stroke();

        ctx.fillStyle = "#ff7b29";
        ctx.beginPath();
        ctx.arc(-panjang, 0, 2.8 * s, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.shadowBlur = 10 * s;
        ctx.shadowColor = b.tim === "biru" ? "#2de2c8" : "#ff6b35";
        ctx.strokeStyle = b.tim === "biru" ? "#b8fff6" : "#ffd27a";
        ctx.lineWidth = Math.max(1.4, 2.5 * s);
        ctx.beginPath();
        ctx.moveTo(-panjang, 0);
        ctx.lineTo(0, 0);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Serpihan pesawat hancur
    for (const sp of serpihan) {
      const alpha = Math.max(0, 1 - sp.umur / sp.maksUmur);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rot);
      ctx.fillStyle = sp.warna;
      ctx.fillRect(-sp.w / 2, -sp.h / 2, sp.w, sp.h);
      ctx.restore();
    }

    // 7. Partikel ledakan & asap
    for (const q of partikel) {
      const prog = q.umur / q.maksUmur;
      const alpha = Math.max(0, (1 - prog) * (q.asap ? 0.55 : 0.95));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = q.warna;
      ctx.beginPath();
      ctx.arc(q.x, q.y, Math.max(0.8, q.r), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 8. Kilat & cincin gelombang kejut ledakan pesawat
    for (const ex of ledakan) {
      const t = ex.umur / ex.maksUmur;
      const rInti = (16 + t * 52) * ex.skala;
      const rCincin = (10 + t * 115) * ex.skala;

      // Cahaya bola api inti
      if (t < 0.65) {
        const aInti = (1 - t / 0.65) * 0.92;
        const g = ctx.createRadialGradient(ex.x, ex.y, 1, ex.x, ex.y, rInti);
        g.addColorStop(0, `rgba(255, 255, 235, ${aInti})`);
        g.addColorStop(0.35, `rgba(255, 195, 55, ${aInti * 0.85})`);
        g.addColorStop(0.7, `rgba(255, 90, 20, ${aInti * 0.45})`);
        g.addColorStop(1, "rgba(255, 60, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, rInti, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cincin gelombang kejut (shockwave)
      ctx.save();
      ctx.strokeStyle = `rgba(255, 224, 150, ${(1 - t) * 0.65})`;
      ctx.lineWidth = Math.max(1, (1 - t) * 3.5 * ex.skala);
      ctx.beginPath();
      ctx.arc(ex.x, ex.y, rCincin, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function loop(waktu) {
    if (!aktif) return;
    const dt = waktuLalu ? Math.min(0.05, (waktu - waktuLalu) / 1000) : 0.016;
    waktuLalu = waktu;

    if (!kurangiGerak) {
      perbarui(dt);
    }
    gambar(waktu);
    rafId = requestAnimationFrame(loop);
  }

  function tanganiResize() {
    if (!aktif) return;
    aturUkuran();
    inisialisasiLangit();
  }

  return {
    mulai() {
      if (aktif) return;
      aktif = true;
      waktuLalu = 0;
      aturUkuran();
      inisialisasiLangit();

      // Isi langit langsung dengan 6 pesawat agar adegan tempur langsung hidup sejak detik pertama
      if (pesawat.length === 0) {
        for (let i = 0; i < 6; i++) {
          spawnPesawat(i % 2 === 0 ? "biru" : "merah");
          pesawat[pesawat.length - 1].z = acak(0.22, 0.72);
        }
      }

      window.addEventListener("resize", tanganiResize);
      rafId = requestAnimationFrame(loop);
    },
    hentikan() {
      if (!aktif) return;
      aktif = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      window.removeEventListener("resize", tanganiResize);
    },
  };
}
