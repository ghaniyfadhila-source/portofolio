# 14: Sertifikat

**What to build:** Halaman `/sertifikat` dengan kartu sertifikat yang tersedia, thumbnail nyata dari PDF, dan tombol buka PDF, plus ringkasan di Beranda. Menambah Sertifikat baru cukup menambah satu entri data.

**Blocked by:** 03

**Status:** done

- [x] Data Sertifikat berisi 2 entri: JHIC 2026 dan Smart Room/Studentpreneur 2026, masing-masing dengan judul, penerbit, tanggal, nomor bila ada, thumbnail, dan berkas PDF.
- [x] Thumbnail dirender dari PDF di `certificates/` (pemetaan berkas sesuai isi: JHIC = Bootcamp WebDev - Ghaniy, Studentpreneur = Smart Room).
- [x] `/sertifikat` menampilkan kedua kartu dengan thumbnail beralt dan tombol buka PDF yang merespons 200.
- [x] Menambah entri baru otomatis menambah kartu tanpa mengubah layout.
- [x] Tidak ada placeholder kosong untuk YCWC.
- [x] Beranda punya section 03 Sertifikat dengan tautan "Lihat semua" ke `/sertifikat`.
- [x] Tes E2E: 2 sertifikat tampil, tautan PDF 200.

## Resolusi
Implementasi dan verifikasi lokal selesai.
