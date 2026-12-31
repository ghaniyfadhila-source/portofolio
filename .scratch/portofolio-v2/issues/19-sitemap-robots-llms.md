# 19: Sitemap, robots & llms.txt

**What to build:** Berkas crawl yang dihasilkan dari sumber data konten: `sitemap.xml` berisi semua rute kanonik, `robots.txt` mengizinkan crawl dan menunjuk sitemap, `llms.txt` merangkum fakta resmi dan tautan penting.

**Blocked by:** 17

**Status:** done

- [x] `sitemap.xml` memuat Beranda, `/tentang`, `/proyek`, 6 `/proyek/[slug]`, `/keahlian`, `/sertifikat`, `/kontak` dengan host kanonik.
- [x] `robots.txt` mengizinkan crawl dan menunjuk lokasi sitemap.
- [x] `llms.txt` memuat identitas, fakta kanonik, tautan halaman kunci, daftar Proyek, Prestasi, dan Sertifikat.
- [x] Menambah entri konten baru otomatis memperbarui berkas crawl.
- [x] Tes E2E: sitemap, robots, dan llms.txt tersedia, benar, dan memuat rute wajib.

## Resolusi
Implementasi dan verifikasi lokal selesai.
