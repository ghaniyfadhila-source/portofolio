# Glosarium

Istilah kanonik yang dipakai di kode, data, dokumen, dan copy situs. Gunakan ejaan ini persis.

## Proyek
Karya yang punya halaman studi kasus sendiri. Saat ini enam: Skill Manager, Kasir Cashless Skanilan, IsyaratKita, Klinik Dr. Alini, Semarang Bakery, SmartRoom. Disimpan di `src/data/projects.ts` dengan `slug` tetap.

## Studi Kasus
Halaman `/proyek/[slug]` yang menjelaskan satu Proyek lewat lima bagian tetap: Ringkasan, Masalah & tujuan, Solusi & fitur, Tantangan, Hasil & status. Bukan blog dan bukan dokumentasi teknis; tanpa blok kode.

## Prestasi
Capaian lomba. Ada tiga: Finalis Studentpreneur 2026, Quarter Finalist JHIC 2026, dan Tahap Lokal YCWC 2026 (Juara 3 & Juara Favorit, Kategori Senior Developer). Disimpan di `src/data/achievements.ts`, tampil di Beranda dan `/tentang`.

## Sertifikat
Dokumen bukti resmi yang berkas PDF-nya tersedia. Saat ini dua: JHIC 2026 dan Smart Room/Studentpreneur 2026. Prestasi tanpa berkas tidak dibuatkan entri kosong. Disimpan di `src/data/certificates.ts`, tampil di Beranda dan `/sertifikat`.

## Kategori Keahlian
Kelompok teknologi di `/keahlian` beserta daftar proyek yang menjadi bukti pemakaian. Enam kategori: Frontend, Backend, Database, IoT, AI & Integrasi, Tools. Teknologi yang belum dipakai untuk menyelesaikan masalah nyata tidak dicantumkan.

## Beranda
Rute `/`. Menampilkan ringkasan semua topik (hero, proyek, prestasi, sertifikat, keahlian, tentang, kontak) dengan tautan "Lihat semua" ke halaman penuh. Sengaja ringkas agar tidak menduplikasi isi halaman lain.

## Istilah pendukung
- **Konteks proyek**: Proyek Pribadi, Proyek Sekolah, Tugas Sekolah, atau Lomba.
- **Peran**: Solo, atau Tim (semua peran) untuk SmartRoom.
- **Tautan keluar**: tautan ke domain lain dari sebuah Proyek, maksimal dua dan hanya yang terverifikasi.
- **Identitas kanonik**: "Ghaniy Fadhil Altaf — Full-Stack Web Developer & IoT — Siswa PPLG SMKN 9 Semarang".
- **Host kanonik**: `https://www.ghaniyfadhilaltaf.my.id` (apex dialihkan ke www).
