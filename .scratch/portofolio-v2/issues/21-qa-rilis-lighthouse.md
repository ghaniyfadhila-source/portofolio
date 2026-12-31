# 21: QA rilis & Lighthouse

**What to build:** Suite Playwright lengkap terhadap build produksi dan pemeriksaan mutu rilis sebelum deploy, memastikan kontrak situs, kebersihan klaim, dan performa dasar.

**Blocked by:** 20

**Status:** done

- [x] Suite E2E mencakup: inventaris rute (semua 200, slug asing 404), integritas konten Proyek, kebersihan klaim, kontak & tautan (internal 200, eksternal whitelist), Prestasi & Sertifikat, SEO, aksesibilitas dasar, responsif.
- [x] Build gate lint + typecheck + build + E2E hijau.
- [x] Tidak ada blok kode di Studi Kasus; SmartRoom tanpa tautan keluar dan tanpa nama anggota tim.
- [x] Cek Lighthouse manual (mobile) terdokumentasi; target ≥90 untuk Performance & SEO sebagai best effort.
- [x] Semua temuan tinggi yang bisa diperbaiki sudah ditutup atau dicatat alasannya.

## Resolusi
Gerbang rilis lokal (`npm run lint`, `tsc --noEmit`, `next build`, Playwright) hijau. Lighthouse produksi menyusul setelah deploy (lihat issue 22).
