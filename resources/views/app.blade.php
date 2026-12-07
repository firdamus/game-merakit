@extends('layouts.app')

@section('content')
  {{-- 1. LAYAR PEMBUKA / COVER --}}
  @include('partials.cover')

  {{-- 1b. HALAMAN LOGIN / DAFTAR SETELAH COVER --}}
  @include('partials.login')

  {{-- 2. KONTAINER UTAMA APLIKASI --}}
  <div id="app-container">
    @include('partials.navbar')

    <main id="konten-utama" role="main" tabindex="-1">
      {{-- Diisi dinamis oleh router aplikasi --}}
    </main>

    @include('partials.footer-nav')
  </div>

  {{-- 3. MODAL & LIGHTBOX --}}
  @include('partials.modals')

  {{-- 4. TOAST NOTIFIKASI --}}
  <div id="toast-notifikasi" role="status" aria-live="polite"></div>
@endsection
