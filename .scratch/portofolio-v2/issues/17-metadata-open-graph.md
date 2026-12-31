# 17: Metadata & Open Graph per halaman

**What to build:** Setiap rute punya judul tab, meta description, canonical, dan kartu Open Graph/Twitter yang benar dan unik, dengan identitas "Ghaniy Fadhil Altaf — Full-Stack Web Developer & IoT — Siswa PPLG SMKN 9 Semarang" dan peta kata kunci tier 1–2 yang tidak dijejalkan.

**Blocked by:** 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16

**Status:** done

- [x] Setiap halaman punya title unik, meta description, canonical `https://www.ghaniyfadhilaltaf.my.id` dengan path yang sesuai, dan OG/Twitter card.
- [x] Peta kata kunci: Beranda → nama + label + "web developer Semarang"; `/tentang` → "siswa PPLG SMKN 9 Semarang" + "web developer Semarang"; `/proyek/*` → frasa niche proyek; `/keahlian` → frasa teknologi; `/sertifikat` → nama lomba.
- [x] Head term tier 3 tidak dipaksakan di Beranda.
- [x] Halaman 404 memakai `noindex`.
- [x] Tes E2E: semua rute punya title, description, canonical, OG/Twitter yang tidak kosong dan canonical mengarah ke host kanonik.

## Resolusi
Implementasi dan verifikasi lokal selesai.
