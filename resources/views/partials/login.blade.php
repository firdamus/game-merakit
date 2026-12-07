{{-- HALAMAN LOGIN / DAFTAR (MUNCUL SETELAH COVER GAME) --}}
<div id="layar-login" class="tersembunyi" role="dialog" aria-modal="true" aria-labelledby="auth-judul">
  {{-- Latar belakang animasi pertempuran pesawat tempur dari jauh mendekat --}}
  <canvas id="kanvas-pesawat-login" class="auth-kanvas-bg" aria-hidden="true"></canvas>
  <div class="auth-vignette" aria-hidden="true"></div>

  <div class="auth-wadah">
    <div class="auth-kartu">
      <div class="auth-header">
        <h2 class="auth-judul" id="auth-judul">Buat akunmu</h2>
        <p class="auth-subjudul" id="auth-subjudul">
          Dengan akun, progres belajar &amp; skor Rakit PC tersimpan otomatis. Sudah punya akun? Pilih Masuk.
        </p>
      </div>

      {{-- Switch Tab Daftar / Masuk --}}
      <div class="auth-tabs" role="tablist" aria-label="Pilih Daftar atau Masuk">
        <button type="button" id="tab-auth-daftar" class="auth-tab aktif" role="tab" aria-selected="true">
          Daftar
        </button>
        <button type="button" id="tab-auth-masuk" class="auth-tab" role="tab" aria-selected="false">
          Masuk
        </button>
      </div>

      {{-- Pesan error validasi / server --}}
      <div id="auth-pesan-error" class="auth-error" role="alert" hidden></div>

      <form id="form-auth" class="auth-form" novalidate>
        {{-- Nama panggilan (hanya di tab Daftar) --}}
        <div class="auth-grup" id="grup-nama-panggilan">
          <label for="auth-nama" class="auth-label">Nama panggilan</label>
          <input
            type="text"
            id="auth-nama"
            name="nama_panggilan"
            class="auth-input"
            maxlength="15"
            autocomplete="nickname"
          />
        </div>

        {{-- Jenjang & Kelas (dipilih saat Daftar) --}}
        <div class="auth-grid-dua" id="grup-jenjang-kelas">
          <div class="auth-grup">
            <label for="auth-jenjang" class="auth-label">Jenjang</label>
            <select id="auth-jenjang" name="jenjang" class="auth-input auth-select">
              <option value="smp">SMP</option>
              <option value="sma">SMA/MA</option>
              <option value="smk">SMK (TKJ)</option>
            </select>
          </div>
          <div class="auth-grup">
            <label for="auth-kelas" class="auth-label">Kelas</label>
            <select id="auth-kelas" name="kelas" class="auth-input auth-select">
              <option value="7">Kelas 7</option>
              <option value="8">Kelas 8</option>
              <option value="9">Kelas 9</option>
            </select>
          </div>
        </div>

        {{-- Username --}}
        <div class="auth-grup">
          <label for="auth-username" class="auth-label">Username</label>
          <input
            type="text"
            id="auth-username"
            name="username"
            class="auth-input"
            maxlength="30"
            autocapitalize="none"
            autocorrect="off"
            spellcheck="false"
            autocomplete="username"
          />
          <p class="auth-hint" id="hint-username">
            Huruf kecil, angka, titik, atau garis bawah. Dipakai untuk masuk.
          </p>
        </div>

        {{-- Password dengan satu ikon mata (2 fungsi: tampilkan / sembunyikan) --}}
        <div class="auth-grup">
          <label for="auth-password" class="auth-label">Password</label>
          <div class="auth-input-sandi-wrap">
            <input
              type="password"
              id="auth-password"
              name="password"
              class="auth-input auth-input-sandi"
              placeholder="Minimal 6 karakter"
              minlength="6"
              maxlength="72"
              autocomplete="new-password"
            />
            <button
              type="button"
              id="btn-toggle-password"
              class="auth-btn-mata"
              aria-label="Tampilkan password"
              aria-pressed="false"
            >
              <svg class="auth-ikon-mata" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/>
                <circle cx="12" cy="12" r="3"/>
                <line class="garis-coret" x1="3" y1="3" x2="21" y2="21"/>
              </svg>
            </button>
          </div>
          <p class="auth-hint" id="hint-password">
            Ingat baik-baik, ya. Password belum bisa diatur ulang.
          </p>
        </div>

        <button type="submit" id="btn-auth-submit" class="auth-btn-submit">
          <span id="teks-auth-submit">Buat akun</span>
        </button>

        <div class="auth-footer-link">
          <button type="button" id="btn-lanjut-tanpa-akun" class="auth-link-tamu">
            Nanti saja, belajar tanpa akun
          </button>
        </div>
      </form>
    </div>
  </div>
</div>
