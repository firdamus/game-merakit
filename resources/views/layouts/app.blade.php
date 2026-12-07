<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=5.0" />
  <meta name="csrf-token" content="{{ csrf_token() }}" />
  <title>{{ $appTitle ?? 'Rakit PC Edukasi - Belajar & Simulasi Merakit Komputer SMP, SMA, & SMK' }}</title>
  <meta name="description" content="Aplikasi Full-Stack Laravel dan game edukasi interaktif merakit PC/komputer untuk pelajar SMP, SMA/MA, dan SMK dengan materi lengkap, kuis latihan tiga level, dan papan peringkat." />

  <!-- Open Graph / Meta Sosial -->
  <meta property="og:title" content="Rakit PC Edukasi - Belajar & Simulasi Merakit Komputer" />
  <meta property="og:description" content="Aplikasi Full-Stack Laravel dan game edukasi interaktif merakit PC/komputer untuk pelajar SMP, SMA/MA, dan SMK dengan materi lengkap, kuis latihan tiga level, dan papan peringkat." />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#3b1fa8" />

  <!-- PWA Manifest & Icons -->
  <link rel="icon" type="image/svg+xml" href="{{ asset('icons/app-icon.svg') }}" />
  <link rel="apple-touch-icon" href="{{ asset('icons/icon-192.png') }}" />
  <link rel="manifest" href="{{ asset('manifest.json') }}" />

  <!-- Font (butuh internet saat pertama dibuka; cadangan: font bawaan perangkat) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" rel="stylesheet" />

  <script>
    window.LARAVEL_CONFIG = @json($laravelConfig ?? []);
  </script>

  @vite(['resources/css/app.css', 'resources/js/main.js'])
</head>
<body>
  @yield('content')
</body>
</html>
