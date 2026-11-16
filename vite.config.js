import { defineConfig } from "vite";

export default defineConfig({
  // Path relatif supaya hasil build juga jalan di dalam APK (Capacitor) dan di sub-folder hosting.
  base: "./",
  server: { port: 3000, host: true },
  build: {
    outDir: "dist",
    // Hasil bundel JS/CSS masuk dist/bundle/ agar tidak bercampur dengan public/assets/ (gambar & audio).
    assetsDir: "bundle"
  }
});
