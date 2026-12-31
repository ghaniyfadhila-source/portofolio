# 20: Aksesibilitas & responsif

**What to build:** Audit dan perbaikan aksesibilitas serta tata letak responsif di seluruh halaman: navigasi keyboard, pembaca layar, kontras, dan kenyamanan di ponsel.

**Blocked by:** 19

**Status:** done

- [x] axe-core tanpa pelanggaran serius di Beranda, `/proyek`, satu Studi Kasus, dan `/keahlian`.
- [x] Setiap halaman punya tepat satu H1 dan hierarki heading benar.
- [x] Semua gambar punya alt non-kosong dan bermakna.
- [x] Skip link berfungsi; semua navigasi dan menu mobile bisa dipakai dengan keyboard; fokus terlihat.
- [x] Kontras teks memenuhi AA (termasuk aksen di latar tinta dan meta di surface-warm).
- [x] Viewport 375 px tidak ada overflow horizontal di semua halaman; menu mobile bisa dibuka dan dipakai bernavigasi.
- [x] Tanpa cookie banner dan tanpa animasi yang mengganggu preferensi reduced motion.

## Resolusi
Suite Playwright di `tests/site.spec.ts` (102 tes, desktop + mobile) lolos bersama axe-core dan cek overflow 375px.
