# 01: Fondasi repo & toolchain

**What to build:** Repo kerja siap dibangun dan diuji sebagai situs Next.js static-first. Folder di-init git dan diarahkan ke repo `ghaniyfadhila-source/portofolio` tanpa menghilangkan riwayat lama. Next.js App Router + React + TypeScript + Tailwind CSS, halaman di-generate statis, tanpa backend/database/CMS. Skrip lint, typecheck, build, dan E2E tersedia; Playwright menguji build produksi yang dijalankan lokal dan membuktikan Beranda merespons 200 dengan satu H1.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Repo terinisialisasi dan terhubung ke remote `ghaniyfadhila-source/portofolio`; commit lama tetap ada di riwayat.
- [x] Situs Next.js TypeScript + Tailwind berjalan dan `build` menghasilkan halaman statis.
- [x] Perintah lint, typecheck, build, dan test tersedia; build gate gagal jika salah satu gagal.
- [x] Playwright mengonfigurasi build produksi lokal sebagai target uji.
- [x] Tes smoke: `/` merespons 200 dan menampilkan tepat satu H1.

## Resolusi
Implementasi dan verifikasi lokal selesai.
