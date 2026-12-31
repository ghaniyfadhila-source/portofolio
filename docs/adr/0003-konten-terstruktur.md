# ADR 0003: Konten terstruktur di repo, tanpa CMS

## Konteks
Konten situs ini ditulis oleh satu orang, berjumlah kecil, dan harus konsisten dengan fakta yang bisa diperiksa (slug, konteks, peran, tautan keluar, klaim). CMS menambah layanan, autentikasi, dan kemungkinan data tidak sinkron dengan kode.

## Keputusan
Satu modul data bertipe di `src/data/` menjadi sumber kebenaran: `profile.ts`, `projects.ts`, `achievements.ts`, `certificates.ts`, `skills.ts`. Halaman dan berkas crawl (`sitemap.xml`, `llms.txt`) dibangun dari modul itu. Validasi dilakukan TypeScript saat build dan Playwright setelah build.

## Konsekuensi
- Menambah Proyek, Prestasi, Sertifikat, atau Kategori Keahlian berarti menambah satu entri; halaman dan sitemap ikut berubah otomatis.
- Tidak ada editor non-teknis; perubahan konten butuh commit. Ini diterima karena pemiliknya juga pengembang.
- Aturan konten (maksimal dua tautan keluar, tanpa klaim terlarang) bisa diuji sebagai tes, bukan sekadar konvensi.
- Kalau nanti ada penulis lain atau konten artikel yang sering berubah, pertimbangkan MDX atau CMS berbasis git, bukan database.
