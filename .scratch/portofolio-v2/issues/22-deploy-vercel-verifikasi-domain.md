# 22: Deploy Vercel & verifikasi domain

**What to build:** Situs rilis di `https://www.ghaniyfadhilaltaf.my.id` menggantikan situs lama di domain yang sama, memakai project Vercel yang terhubung ke repo `ghaniyfadhila-source/portofolio`.

**Blocked by:** 21

**Status:** ready-for-human

- [ ] Commit di-push ke repo `ghaniyfadhila-source/portofolio`; riwayat lama tetap ada.
- [ ] Vercel mendeteksi Next.js dan build produksi sukses tanpa environment variable untuk fitur inti.
- [ ] Domain `ghaniyfadhilaltaf.my.id` mengarah ke `www` (apex → www) dan situs baru tampil.
- [ ] Verifikasi produksi: semua rute, aset, PDF sertifikat, `sitemap.xml`, `robots.txt`, `llms.txt`, dan JSON-LD dapat diakses.
- [ ] Lighthouse produksi mobile terdokumentasi.

## Resolusi
Kode dan panduan siap. Deploy, domain, dan Lighthouse produksi butuh akun Vercel pemilik; langkahnya ada di `docs/deploy-vercel.md`.
