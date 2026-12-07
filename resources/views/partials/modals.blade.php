{{-- MODAL POPUP PENGATURAN --}}
<div class="modal-overlay" id="modal-pengaturan" role="dialog" aria-modal="true" aria-labelledby="judul-pengaturan">
  <div class="modal-konten">
    <div class="modal-header">
      <h2 class="modal-judul" id="judul-pengaturan">Pengaturan Aplikasi</h2>
      <button class="btn-tutup-modal" id="btn-tutup-pengaturan" aria-label="Tutup Pengaturan">✕</button>
    </div>

    <div class="grup-slider-suara">
      <div class="slider-item">
        <div class="slider-header">
          <span style="display:flex;align-items:center;gap:6px;">
            <span id="icon-vol-backsound" style="width:18px;height:18px;display:inline-flex;"></span>
            <span>Volume Backsound (Musik)</span>
          </span>
        </div>
        <input type="range" id="slider-vol-backsound" class="slider-input-bar" min="0" max="1" step="0.05" value="0.6" />
      </div>

      <div class="slider-item">
        <div class="slider-header">
          <span style="display:flex;align-items:center;gap:6px;">
            <span id="icon-vol-klik" style="width:18px;height:18px;display:inline-flex;"></span>
            <span>Volume Sound Klik (Tombol)</span>
          </span>
        </div>
        <input type="range" id="slider-vol-klik" class="slider-input-bar" min="0" max="1" step="0.05" value="0.8" />
      </div>
    </div>

    <div style="border-top:1px solid var(--border-subtle);padding-top:16px;display:flex;flex-direction:column;gap:10px;">
      <button id="btn-buka-profil-modal" class="btn-primer" style="width:100%;min-height:48px;justify-content:center;">
        <span class="ik-inline" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle class="ik-a" cx="12" cy="8.2" r="3.6"/><path class="ik-f" d="M4.8 19.6a7.2 7.2 0 0 1 14.4 0"/></svg></span>
        <span>Ganti Profil / Akun Pemain</span>
      </button>
      <div id="pengaturan-status-akun" style="font-size:0.78rem;color:var(--text-muted);text-align:center;"></div>
      <button id="btn-akun-auth-modal" class="btn-sekunder" style="width:100%;min-height:44px;justify-content:center;">
        <span id="ikon-btn-akun-auth" class="ik-inline" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle class="ik-a" cx="8.2" cy="12" r="4"/><path d="M12.2 12h8.6M17.4 12v3M20.2 12v2.2"/></svg></span>
        <span id="teks-btn-akun-auth">Masuk / Daftar Akun</span>
      </button>
    </div>
  </div>
</div>

{{-- KARTU PROFIL PEMAIN --}}
<div class="modal-overlay" id="modal-kartu-profil" role="dialog" aria-modal="true" aria-labelledby="judul-kartu-profil">
  <div class="modal-konten kp-lembar">
    <button class="btn-tutup-modal kp-tutup" id="btn-tutup-kartu-profil" aria-label="Tutup kartu profil">✕</button>
    <div id="kartu-profil-isi"></div>
  </div>
</div>

{{-- MODAL EDIT PROFIL PEMAIN --}}
<div class="modal-overlay" id="modal-profil" role="dialog" aria-modal="true" aria-labelledby="judul-profil">
  <div class="modal-konten">
    <div class="modal-header">
      <h2 class="modal-judul" id="judul-profil">Profil Pemain</h2>
      <button class="btn-tutup-modal" id="btn-tutup-profil" aria-label="Tutup Form Profil">✕</button>
    </div>

    <form id="form-edit-profil" style="display:flex;flex-direction:column;gap:14px;">
      <div>
        <label for="input-nama-pemain" style="font-size:0.85rem;color:var(--text-muted);display:block;margin-bottom:6px;">
          Nama Pemain (2 - 15 Karakter):
        </label>
        <input type="text" id="input-nama-pemain" maxlength="15" required style="width:100%;padding:10px 14px;border-radius:8px;background:#fff;border:2px solid #5b3fd1;color:#1e1b4b;" />
      </div>

      <div>
        <label style="font-size:0.85rem;color:var(--text-muted);display:block;margin-bottom:6px;">
          Pilih Avatar:
        </label>
        <div class="grid-avatar-pilihan" id="grid-pilih-avatar-wadah"></div>
      </div>

      <button type="submit" class="btn-primer" style="width:100%;min-height:48px;justify-content:center;margin-top:6px;">
        <span>Konfirmasi Simpan Profil</span>
      </button>
    </form>
  </div>
</div>

{{-- MODAL KONFIRMASI UNIVERSAL --}}
<div class="modal-overlay" id="modal-konfirmasi" role="dialog" aria-modal="true">
  <div class="modal-konten" style="max-width:380px;text-align:center;">
    <h3 id="konfirmasi-judul" style="font-size:1.15rem;font-weight:800;color:var(--text-main);">Konfirmasi</h3>
    <p id="konfirmasi-pesan" style="font-size:0.9rem;color:var(--text-muted);line-height:1.5;">Yakin?</p>
    <div style="display:flex;gap:10px;margin-top:10px;">
      <button id="btn-konfirmasi-batal" class="btn-sekunder" style="flex:1;min-height:44px;justify-content:center;">Batal</button>
      <button id="btn-konfirmasi-ya" class="btn-reset-bahaya" style="flex:1;min-height:44px;justify-content:center;">Ya, Lanjutkan</button>
    </div>
  </div>
</div>

{{-- MODAL LIGHTBOX FOTO --}}
<div class="modal-overlay" id="modal-lightbox" onclick="this.classList.remove('terbuka')" role="dialog">
  <div class="lightbox-gambar-wadah" onclick="event.stopPropagation()">
    <img id="lightbox-img" src="" alt="Pratinjau Foto" />
    <div id="lightbox-caption" style="margin-top:10px;font-size:0.9rem;color:#f8fafc;font-weight:600;"></div>
    <button class="btn-sekunder" style="margin-top:10px;padding:6px 16px;" onclick="document.getElementById('modal-lightbox').classList.remove('terbuka')">Tutup Pratinjau</button>
  </div>
</div>
