# 07: Studi Kasus IsyaratKita + pola halaman

**What to build:** Pola halaman Studi Kasus `/proyek/[slug]` lengkap dan Studi Kasus pertama (IsyaratKita) yang bisa dibaca utuh: breadcrumb, kepala, gambar utama, sidebar daftar isi + semua Proyek, artikel 400–700 kata tanpa potongan kode, dan proyek berikutnya.

**Blocked by:** 06

**Status:** done

- [x] Rute `/proyek/isyaratkita` merespons 200 dengan breadcrumb Proyek → Studi Kasus.
- [x] Kepala memuat nomor proyek, judul, lead, dan meta konteks/peran/status.
- [x] Gambar utama memakai screenshot nyata dengan mono caption dan alt deskriptif.
- [x] Sidebar memuat daftar isi 01–07 dan daftar semua Proyek dengan IsyaratKita aktif; menaut ke proyek berikutnya (Klinik Dr. Alini).
- [x] Artikel memuat urutan: Ringkasan → Masalah & tujuan → Solusi & fitur → Tech stack → Tantangan → Hasil & status → Tautan.
- [x] Konten IsyaratKita 400–700 kata, berbahasa Indonesia, tanpa blok kode; fakta sesuai repo (React 19 + TypeScript + Vite + Tailwind v4, MediaPipe Tasks Vision 21 landmark, gestur statis A–Z + dinamis, Web Speech API, Gemini AI Vision, kamus SIBI, riwayat localStorage).
- [x] Tautan keluar hanya Demo dan GitHub.
- [x] Slug tak dikenal → 404.
- [x] Tes E2E kontrak proyek: konteks, peran, tech stack, minimal 1 screenshot beralt, tautan keluar ≤2, tanpa blok kode.

## Resolusi
Implementasi dan verifikasi lokal selesai.
