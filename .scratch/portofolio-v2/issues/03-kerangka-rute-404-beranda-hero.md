# 03: Kerangka rute, 404 & Beranda hero

**What to build:** Kerangka semua halaman nyata dengan shell global, data Profil sebagai sumber kebenaran tunggal, dan Beranda hero yang langsung bisa dinilai rekruter. Semua rute kanonik sudah merespons 200 dengan satu H1; URL tak dikenal memberi 404 yang jelas.

**Blocked by:** 02

**Status:** done

- [x] Modul data terstruktur (typed) untuk Profil: nama, label "Full-Stack Web Developer & IoT", sekolah SMKN 9 Semarang, jurusan PPLG, lokasi Semarang, foto, kontak, sosial.
- [x] Rute `/`, `/tentang`, `/proyek`, `/keahlian`, `/sertifikat`, `/kontak` masing-masing merespons 200 dan punya tepat satu H1; tidak ada rute `/about` atau `/contact`.
- [x] Navigasi keyboard memungkinkan lompat ke konten utama (skip link).
- [x] Halaman 404 berbahasa Indonesia dengan jalan kembali ke Beranda dan `noindex`.
- [x] Beranda hero menampilkan nama, label, status siswa PPLG SMKN 9 Semarang, lokasi Semarang, foto `fadhil.webp` sebagai elemen visual utama, dan CTA.
- [x] Mengganti foto profil cukup dengan menimpa satu berkas aset tanpa menyentuh layout.
- [x] Tes E2E: semua rute 200, rute asing 404, skip link dan H1 benar.

## Resolusi
Implementasi dan verifikasi lokal selesai.
