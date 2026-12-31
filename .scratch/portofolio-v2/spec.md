# Spec: Portofolio Ghaniy Fadhil Altaf — Rebuild Total

Status: ready-for-agent

## Problem Statement

Portofolio Ghaniy Fadhil Altaf saat ini berada di `https://www.ghaniyfadhilaltaf.my.id` sebagai situs HTML statis bergaya template. Dari sudut pandang pemilik (Ghaniy, siswa SMKN 9 Semarang jurusan PPLG yang mencari PKL/magang dan sedang menempuh lomba):

- Daftar karya tidak lengkap dan tidak akurat: Skill Manager, Kasir Cashless Skanilan, dan SmartRoom belum tampil, sementara Si-Taplan dan Website Semarangan masih dipajang; ada klaim "Freelance Web Developer" yang tidak sesuai fakta (semua proyek adalah tugas sekolah, proyek pribadi, dan lomba), motto yang ingin dihapus, dan penghitung "Proyek Selesai: 0".
- Prestasi dan sertifikat (JHIC 2026, Studentpreneur 2026, YCWC 2026) tidak terlihat sama sekali.
- Pencarian "Ghaniy Fadhil Altaf" menampilkan orang lain bernama mirip (profil basket DBL, peserta kaligrafi) dan situs ini tidak muncul; AI belum mengenali entitasnya.
- Untuk kata kunci lokal ("web developer semarang", "developer semarang") hasil didominasi developer senior dan software house; untuk head term ("software engineer", "software developer", "website developer", "junior developer") didominasi job board global.
- Pengunjung (rekruter PKL/magang, guru/industri, juri lomba) tidak mendapat bukti kompetensi yang cepat dipindai: tidak ada screenshot proyek, studi kasus, bukti keahlian, atau tautan ke sumber.

## Solution

- Bangun ulang total sebagai situs Next.js (React + TypeScript + Tailwind CSS) statis-first di domain yang sama, berbahasa Indonesia, dengan identitas "Ghaniy Fadhil Altaf — Full-Stack Web Developer & IoT — Siswa PPLG SMKN 9 Semarang".
- Arsitektur: navbar menuju halaman nyata (`/tentang`, `/proyek`, `/keahlian`, `/sertifikat`, `/kontak`), sementara Beranda (`/`) adalah halaman panjang berisi ringkasan semua topik yang bisa di-scroll, masing-masing menaut ke halaman penuhnya.
- Konten: 6 Proyek (semua punya Studi Kasus `/proyek/[slug]` 400–700 kata tanpa potongan kode, screenshot nyata, maks 2 tautan keluar), 3 Prestasi, Sertifikat yang tersedia + penambahan mudah di masa depan, Kategori Keahlian dengan bukti proyek, dan data kontak yang sudah ditetapkan.
- Kejujuran faktual: deskripsi SmartRoom memakai fakta repo; tanpa nama anggota tim, tanpa klaim ESP32/sensor arus, tanpa klaim freelance, tanpa status "Tersedia", tanpa motto, tanpa tombol CV.
- Desain: arah "warm editorial minimal" hasil sintesis dua referensi 21st.dev (Creative Portfolio 2 oleh @laziekiki dan Matias oleh @themeocean, tidak disalin 100%) — mockup di FigCraft lebih dulu memakai skill unslop dan humanizer, disetujui Ghaniy, baru implementasi kode.
- SEO & AI discoverability: target Tier 1 (nama + SMKN 9 Semarang) dan Tier 2 (frasa lokal & niche proyek) dulu; Tier 3 (head term) aspirasi jangka panjang tanpa jaminan. Pondasi teknis: metadata per halaman, canonical, Open Graph, JSON-LD, sitemap, robots, llms.txt, konten ter-render server, Core Web Vitals; ditambah Search Console/Bing, penyelarasan bio lintas platform, dan artikel teknis fase 2.
- Rilis bertahap: Fase 0 mockup & approval → Fase 1 inti (semua halaman, konten, SEO, deploy) → Fase 2 pertumbuhan (artikel, sertifikat tambahan, foto baru, CV bila ada).

## User Stories

**Rekruter PKL/magang, guru/industri**

1. As a rekruter PKL/magang, I want to see nama, label "Full-Stack Web Developer & IoT", status siswa PPLG SMKN 9 Semarang, lokasi Semarang, dan foto di hero Beranda, so that I can judge relevansi dalam beberapa detik.
2. As a rekruter, I want Beranda memuat ringkasan Tentang, proyek unggulan, keahlian, prestasi/sertifikat, dan kontak yang bisa di-scroll tanpa klik, so that I can menilai profil secara utuh dalam satu halaman.
3. As a rekruter, I want tiap section di Beranda punya tautan "Lihat semua" ke halaman penuh, so that I can mendalami tanpa bingung.
4. As a rekruter, I want setiap kartu proyek menampilkan judul, konteks (Proyek Pribadi / Proyek Sekolah / Tugas Sekolah / Lomba), peran (Solo / Tim), ringkasan satu-dua kalimat, tech stack, dan screenshot nyata, so that bukti kerja langsung terlihat.
5. As a rekruter, I want setiap kartu proyek punya maksimal 2 tautan keluar yang hanya mengarah ke URL yang benar-benar ada (Demo/Source/npm), so that saya tidak menemukan tombol mati.
6. As a rekruter, I want proyek tanpa demo publik (Kasir Cashless Skanilan, SmartRoom) tidak menampilkan tombol demo/repo palsu dan mengarahkan saya ke Studi Kasus, so that informasi tetap jelas dan jujur.
7. As a rekruter, I want halaman `/proyek` menampilkan keenam Proyek lengkap dengan konteks dan perannya, so that saya bisa membandingkan semuanya.
8. As a rekruter, I want setiap Proyek memiliki halaman Studi Kasus `/proyek/[slug]` 400–700 kata (ringkasan → konteks & peran → masalah/tujuan → solusi & fitur → tech stack → tantangan → hasil/status → screenshot → tautan), tanpa potongan kode, so that saya bisa menilai kedalaman teknik tanpa harus membaca kode.
9. As a rekruter, I want Studi Kasus SmartRoom menyebut implementasi repo (Rust Axum/Askama/PostgreSQL, firmware ESP8266 + DHT11, WhatsApp AI WAHA + 9Router, estimasi daya, mode Manual/Schedule/Temperature, dashboard admin & customer) tanpa nama anggota tim lain, so that klaimnya terverifikasi dan tetap sesuai janji.
10. As a rekruter, I want `/keahlian` mengelompokkan keahlian per Kategori Keahlian dan menautkan tiap kategori ke Proyek yang membuktikannya, so that saya bisa memeriksa bukti.
11. As a rekruter, I want `/tentang` memuat narasi singkat, foto, pendidikan (SMKN 9 Semarang — PPLG, 2025–sekarang), dan ketiga Prestasi (Studentpreneur 2026, JHIC 2026, YCWC 2026), so that latar belakang dan capaian mudah dipahami.
12. As a rekruter, I want `/sertifikat` menampilkan sertifikat yang tersedia sebagai kartu dengan thumbnail dan tombol buka PDF, so that saya bisa memverifikasi.
13. As a rekruter, I want Prestasi ditulis dengan nama resmi dan capaian apa adanya, so that kredibilitasnya terjaga.
14. As a rekruter, I want `/kontak` menampilkan email, nomor WhatsApp (teks + tombol), LinkedIn, GitHub, Instagram, dan lokasi Semarang, so that saya bisa menghubungi lewat kanal pilihan saya.
15. As a rekruter, I want tidak ada contact form, status "Tersedia", motto, atau tombol CV, so that halaman hanya memuat hal yang benar-benar ada.
16. As a rekruter, I want tautan sosial eksternal dan tautan internal berfungsi semua, so that tidak ada jalan buntu.
17. As a rekruter di ponsel, I want navigasi, tipografi, dan screenshot tetap nyaman dibaca, so that saya bisa menilai dari HP.
18. As a rekruter, I want setiap halaman punya judul tab, deskripsi, dan URL yang jelas, so that saya bisa mem-bookmark/membagikannya.
19. As a pengunjung, I want halaman 404 yang jelas dengan jalan kembali ke Beranda, so that kesalahan URL tidak memutus navigasi.
20. As a pengunjung, I want navigasi keyboard, teks alternatif gambar, kontras yang cukup, dan satu H1 per halaman, so that situs bisa diakses semua orang.

**Juri lomba / komunitas**

21. As a juri lomba, I want bukti prestasi lomba (nama lomba resmi, penyelenggara, capaian, tahun) tampil di Beranda dan `/tentang`, so that saya bisa mencocokkannya dengan catatan lomba.
22. As a juri lomba, I want prestasi SmartRoom (Finalis Studentpreneur 2026) tertaut ke Studi Kasus SmartRoom, so that capaian dan karyanya terhubung.
23. As a juri lomba, I want melihat bahwa YCWC 2026 (Tahap Lokal, Juara 3 & Juara Favorit, Kategori Senior Developer) dicatat sebagai prestasi meski sertifikatnya belum diunggah, so that informasinya lengkap dan jujur.

**Ghaniy Fadhil Altaf (pemilik)**

24. As Ghaniy, I want portofolio dibangun ulang di repo `ghaniyfadhila-source/portofolio` yang sama dengan riwayat lama tetap ada, so that koneksi Vercel dan domain tetap dan tidak ada kode yang hilang.
25. As Ghaniy, I want melihat mockup desain di FigCraft (Beranda + satu halaman dalam) beserta screenshot, so that saya bisa menyetujui arah visual sebelum kode ditulis.
26. As Ghaniy, I want mockup dibuat memakai skill unslop dan humanizer, so that UI dan copy tidak terasa seperti template AI.
27. As Ghaniy, I want mengganti foto profil `fadhil.webp` cukup dengan menimpa satu aset, so that saya tidak perlu menyentuh layout.
28. As Ghaniy, I want menambah Sertifikat baru (mis. foto sertifikat YCWC, sertifikat lain nanti) cukup dengan menambah entri data terstruktur, so that halaman `/sertifikat` dan Beranda ikut bertambah otomatis.
29. As Ghaniy, I want menambah artikel teknis fase 2 (2–4 artikel) tanpa merombak arsitektur, so that strategi long-tail SEO berlanjut.
30. As Ghaniy, I want semua fakta proyek, prestasi, keahlian, dan kontak berasal dari satu sumber data terstruktur di repo, so that tidak ada perbedaan antar halaman.
31. As Ghaniy, I want daftar Keahlian hanya memuat kemampuan yang bisa dipertanggungjawabkan (tanpa Rust, Tuya IR, Python, MongoDB, Docker), so that saya tidak terkunci saat ditanya wawancara.
32. As Ghaniy, I want konten Studi Kasus didraf dari repo lalu saya review sebelum rilis, so that akurasi dan nada bahasa sesuai.

**Mesin pencari & AI**

33. As Ghaniy, I want mencari "Ghaniy Fadhil Altaf" di Google menampilkan portofolio ini di posisi teratas dengan benar (tidak tertukar dengan nama mirip), so that rekruter percaya entitasnya benar.
34. As Ghaniy, I want halaman-halaman mengincar frasa Tier 2 ("web developer semarang", "siswa PPLG SMKN 9 Semarang", dan frasa proyek seperti "penerjemah bahasa isyarat SIBI", "kasir RFID Laravel", "skill manager AI"), so that saya punya peluang realistis di halaman 1.
35. As Ghaniy, I want head term Tier 3 ("developer semarang", "junior developer", "website developer", "software engineer", "software developer") tidak dipaksakan ke Beranda dan dieksekusi lewat artikel + bukti eksternal, so that copy tidak terasa keyword stuffing.
36. As Ghaniy, I want setiap halaman punya title, meta description, canonical, Open Graph/Twitter card, so that hasil pencarian & berbagi tautan terlihat benar.
37. As Ghaniy, I want JSON-LD yang valid (Person + sameAs, WebSite, ProfilePage, CreativeWork/SoftwareSourceCode per Proyek, BreadcrumbList), so that mesin pencari memahami entitas dan karyanya.
38. As Ghaniy, I want `sitemap.xml`, `robots.txt`, dan `llms.txt` yang memuat semua rute kanonik, so that crawler mudah mengindeks dan AI membaca ringkasan resmi.
39. As Ghaniy, I want seluruh konten penting ter-render di HTML server (bukan hanya JavaScript), so that crawler dan AI bisa membacanya.
40. As Ghaniy, I want panduan langkah verifikasi Google Search Console & Bing Webmaster + submit sitemap, so that saya bisa melakukan bagian yang butuh akun saya.
41. As Ghaniy, I want draf penyelarasan bio GitHub, headline LinkedIn, profil npm, dan bio Instagram (identitas + link situs), so that entitas konsisten lintas platform.
42. As Ghaniy, I want aset screenshot dan thumbnail sertifikat yang nyata dan teroptimasi dengan alt text deskriptif, so that gambar ikut terindeks.
43. As Ghaniy, I want tahu sejak awal bahwa peringkat #1 dan penyebutan AI tidak bisa dijamin, so that ekspektasi realistis dan fokus ke hal yang bisa dikendalikan.

**Desain & rilis**

44. As Ghaniy, I want arah visual "warm editorial minimal" (kanvas krem hangat, tinta gelap, satu aksen, tipografi display besar + aksen serif miring, label mono, garis tipis, foto bulat/potongan besar, screenshot sebagai bukti utama) tanpa menyalin referensi 100%, so that situs terasa khas, minimalis, dan elegan.
45. As Ghaniy, I want situs di-deploy ke Vercel di `https://www.ghaniyfadhilaltaf.my.id` menggantikan situs lama, so that pengunjung lama diarahkan ke versi baru tanpa ganti alamat.
46. As Ghaniy, I want build lolos lint, typecheck, dan tes sebelum deploy, so that rilis tidak membawa regresi.

## Implementation Decisions

### Arsitektur & rute
- Next.js App Router + React + TypeScript + Tailwind CSS; static-first (halaman di-generate statis; data konten di repo; tanpa database/CMS/backend). Deploy Vercel.
- Rute: `/` (Beranda), `/tentang`, `/proyek`, `/proyek/[slug]`, `/keahlian`, `/sertifikat`, `/kontak`, halaman 404. Tidak ada `/about` atau `/contact`; slug konsisten Bahasa Indonesia.
- Slug 6 Proyek: `skill-manager`, `kasir-cashless-skanilan`, `isyaratkita`, `klinik-dr-alini`, `semarang-bakery`, `smart-room`.
- Navbar: tautan ke rute nyata (Opsi A): Tentang · Proyek · Keahlian · Sertifikat · Kontak; brand → `/`. Di Beranda, navbar tetap menuju halaman (bukan smooth-scroll); Beranda tetap bisa di-scroll memuat ringkasan semua topik; tiap section punya tautan "Lihat semua". Section Beranda sengaja ringkas agar tidak menduplikasi halaman penuh (menghindari kanibalisasi SEO).
- Navigasi mobile: topbar ringkas (brand saja, 56 px) + bottom navbar melayang (bar tinta 350×72 px, radius 24, ikon + label: Beranda · Proyek · Tentang · Kontak). Item aktif ditandai lingkaran aksen 40 px yang menonjol di atas bar dengan cincin warna canvas; item nonaktif memakai `color/on-ink-muted`. Bottom nav `position: fixed` dengan `padding-bottom: env(safe-area-inset-bottom)`, konten dan footer diberi ruang bawah agar tidak tertutup; target sentuh tiap item ≥ 72 px tinggi. Navbar desktop tidak berubah.
- Breadcrumb di halaman dalam (Proyek → Studi Kasus); 404 memakai `noindex`.

### Model konten
- Satu modul data terstruktur (typed) sebagai sumber kebenaran: Profil (nama, label, sekolah, lokasi, foto, kontak, sosial), Proyek (slug, judul, konteks, peran, ringkasan, status, tech stack, isi Studi Kasus terstruktur per bagian, screenshot + alt, tautan keluar ≤2, tanpa kode), Prestasi (3), Sertifikat (judul, penerbit, tanggal, nomor bila ada, thumbnail, berkas PDF), Kategori Keahlian (nama, daftar teknologi, bukti proyek), SEO per halaman.
- Menambah Proyek/Prestasi/Sertifikat/Keahlian cukup menambah entri baru; menambah sertifikat tidak mengubah layout.
- Keahlian final: Frontend (React 19, Next.js, TypeScript, Tailwind CSS), Backend (Laravel 11, Filament, Node.js), Database (PostgreSQL, SQLite, MySQL), IoT (ESP8266/ESP32, PlatformIO, RFID RC522, DHT11), AI & Integrasi (MediaPipe, Gemini API, WhatsApp AI (WAHA)), Tools (Git/GitHub, Vercel, Linux). Hapus Rust, Tuya IR, Python, MongoDB, Docker.
- Prestasi: (1) Lomba Studentpreneur Tingkat Nasional 2026 — Finalis, Smart Room, Lembaga Kewirausahaan UDINUS, 22–23 Des 2026; (2) Jagoan Hosting Innovation Competition (JHIC) 2026 — Quarter Finalist, Web Development, Jagoan Hosting × Komdigi × Garuda Spark, 12 Sep–30 Nov 2026; (3) Young Coders World Cup (YCWC) 2026 — Tahap Lokal (Local Competition), Juara 3 & Juara Favorit, Kategori Senior Developer, Timedoor Academy.
- Sertifikat tersedia: JHIC 2026 dan Smart Room/Studentpreneur 2026; YCWC ditambahkan saat foto sertifikat diberikan (tanpa placeholder kosong; YCWC tetap tampil di Prestasi).
- Klaim yang dilarang: "Freelance Web Developer"; status "Tersedia untuk proyek baru"; motto "usaha tidak akan mengkhianati hasil"; tombol CV; nama anggota tim SmartRoom; klaim ESP32/sensor arus SmartRoom; proyek lama Si-Taplan & Semarangan.
- SmartRoom: peran ditulis sebagai "mengerjakan semua peran" tanpa nama lain; tanpa tautan repo (privat) dan tanpa demo; deskripsi dari repo; status "Finalis Studentpreneur 2026".
- Konteks proyek: skill-manager = Proyek Pribadi · Solo; kasir-cashless-skanilan = Proyek Sekolah · Solo; isyaratkita = Proyek Pribadi · Solo; klinik-dr-alini = Tugas Sekolah · Solo; semarang-bakery = Tugas Sekolah · Solo; smart-room = Lomba · Tim (semua peran).
- Tautan keluar maksimal 2 per Proyek (kartu & Studi Kasus): IsyaratKita (Demo → https://www.isyaratkita.web.id/ + Source GitHub); klinik-dr-alini (Demo + Source); semarang-bakery (Demo + Source); skill-manager (Source GitHub + halaman paket npm); kasir-cashless-skanilan (Source GitHub saja); smart-room (tidak ada tautan keluar). Hanya tautan yang terverifikasi.
- Kontak: email ghaniyfadhila@gmail.com; WhatsApp +62 831-0355-2129 (ditampilkan sebagai teks + tombol wa.me); LinkedIn; GitHub; Instagram @jessaarrons; lokasi Semarang. Tanpa form. Foto: `fadhil.webp` dari situs lama (dapat diganti dengan menimpa aset).
- Bahasa tunggal: Indonesia; istilah teknis tetap Inggris.

### Aset & screenshot
- Screenshot live untuk IsyaratKita, Klinik Dr. Alini, Semarang Bakery.
- Jalankan lokal untuk Skill Manager, Kasir Cashless Skanilan, SmartRoom; ambil screenshot UI nyata. Jika SmartRoom tidak dapat berjalan penuh karena dependensi eksternal (PostgreSQL/Tuya/WAHA/LLM), jalankan bagian yang bisa dirender dengan data seed; jangan memalsukan UI.
- Thumbnail sertifikat dirender dari PDF di `certificates/`; foto sertifikat YCWC ditambahkan kemudian.
- Semua gambar punya alt deskriptif, dioptimasi (format modern, ukuran tepat, lazy loading kecuali LCP).

### SEO teknis & konten
- Host kanonik: `https://www.ghaniyfadhilaltaf.my.id` (redirect apex → www di Vercel).
- Per halaman: title unik (pola nama + peran + topik), meta description, canonical, OG/Twitter, JSON-LD sesuai jenis halaman.
- JSON-LD: Person (name, jobTitle, affiliation/sekolah, address Semarang, sameAs semua sosial + npm, knowsAbout, url) global; WebSite + ProfilePage; CreativeWork/SoftwareSourceCode per Proyek; BreadcrumbList; ItemList di `/proyek` dan `/sertifikat`.
- `sitemap.xml` memuat semua rute kanonik; `robots.txt` mengizinkan crawl + menunjuk sitemap; `llms.txt` ringkas berisi fakta kanonik, tautan halaman kunci, daftar Proyek/Prestasi/Sertifikat.
- Identitas entitas konsisten di semua halaman: "Ghaniy Fadhil Altaf — Full-Stack Web Developer & IoT — Siswa PPLG SMKN 9 Semarang".
- Peta kata kunci: Beranda → nama + label + "web developer Semarang"; `/tentang` → nama + "siswa PPLG SMKN 9 Semarang" + "web developer Semarang"; `/proyek/*` → frasa niche tiap proyek; `/keahlian` → frasa teknologi; `/sertifikat` → nama lomba. Tier 3 tidak dipaksakan di Beranda.
- Kualitas: HTML ter-render server, heading hierarki benar, satu H1 per halaman, skip link, gambar alt, Core Web Vitals hijau, tanpa cookie banner.
- Off-site (dipandu, bukan diotomatiskan dari kode): Google Search Console & Bing Webmaster verification + submit sitemap; draf bio GitHub/LinkedIn/npm/Instagram + tautan situs; tautan balik di README repo publik; tautan dari halaman sekolah/komunitas bila ada.
- Fase 2 (artikel): 2–4 artikel teknis yang diturunkan dari Proyek untuk long-tail; rute artikel disiapkan tanpa perombakan.

### Desain & mockup (gerbang persetujuan)
- Fase 0: mockup di FigCraft (tools `figcraft` tersedia) untuk Beranda (desktop + mobile) dan satu halaman dalam (`/proyek/[slug]` atau `/proyek`), memakai skill unslop + humanizer; screenshot ditunjukkan ke pengguna; iterasi sampai disetujui. Implementasi kode baru dimulai setelah persetujuan eksplisit.
- Arah: "warm editorial minimal" — sintesis Creative Portfolio 2 (kanvas krem hangat, tinta hampir hitam, tipografi grotesque display besar dengan satu kata aksen serif miring, label mono uppercase, garis rambut, foto bulat) + Matias (keberanian skala headline & foto, CTA menonjol, satu strip marquee), tanpa menyalin 100%. Satu warna aksen; tanpa gradien ungu/glow; motion halus.
- Design token (warna, tipografi, spasi, radius) dan komponen UI yang dapat dipakai ulang (navbar, footer, ProjectCard, CertificateCard, SkillGroup, SectionHeader, Button, Breadcrumb) dibuat dalam mockup lalu diimplementasikan sebagai komponen kode; komponen/variabel FigCraft jadi acuan.
- Foto `fadhil.webp` diperlakukan sebagai elemen visual utama hero (bulat/potongan besar).
- Aksesibilitas & responsif: kontras AA, target sentuh memadai, navigasi mobile.

### Repo, deploy, dokumentasi
- Repo tujuan: `ghaniyfadhila-source/portofolio` (branch `main` diganti total; commit lama tetap di riwayat). Folder kerja saat ini di-init git dan diarahkan ke repo tersebut.
- Vercel: project yang sama dihubungkan ke repo (otomatis mendeteksi Next.js); domain `ghaniyfadhilaltaf.my.id` (apex → www); tidak perlu environment variable untuk fitur inti.
- Deploy diverifikasi setelah rilis: build sukses, cek rute di domain, sitemap/robots/llms.txt/JSON-LD bisa diakses, Lighthouse.
- Dokumen domain: tulis `GLOSSARY.md` (istilah: Proyek, Studi Kasus, Prestasi, Sertifikat, Kategori Keahlian, Beranda) dan ADR untuk keputusan sulit-dibalik (Next.js static-first; arsitektur rute nyata + Beranda ringkas; konten terstruktur di repo tanpa CMS) agar agen berikutnya punya konteks.
- Rilis bertahap: Fase 0 mockup → Fase 1 inti (semua halaman, aset, konten, SEO, QA, deploy, submit mesin pencari + draf bio eksternal) → Fase 2 pertumbuhan (artikel, sertifikat tambahan, foto baru, CV bila tersedia).

## Testing Decisions

- Prinsip: tes hanya menguji perilaku yang teramati dari luar (HTTP/DOM yang dirender), bukan detail implementasi styling atau struktur internal komponen. Hindari snapshot markup; andalkan build gagal (TypeScript + validasi konten) dan tes berbasis kontrak rute.
- **Satu seam utama**: aplikasi Next.js hasil build produksi yang dijalankan lokal, diuji dengan Playwright (E2E) terhadap kontrak rute, metadata, dan tautan. Tidak ada tes unit komponen terpisah kecuali nanti terbukti perlu.
- Cakupan tes yang direncanakan:
  1. Inventaris rute: Beranda, `/tentang`, `/proyek`, 6 `/proyek/[slug]`, `/keahlian`, `/sertifikat`, `/kontak` merespons 200 dan menampilkan H1 yang benar; slug tak dikenal → 404.
  2. Integritas konten Proyek: `/proyek` memuat 6 Proyek; tiap kartu menaut ke Studi Kasus; tiap Studi Kasus memuat label konteks & peran, tech stack, minimal 1 screenshot dengan alt, tautan keluar ≤2; tidak ada blok kode; smart-room tidak punya tautan repo/demo.
  3. Kebersihan klaim: Beranda & `/tentang` tidak memuat "Freelance", "Tersedia", "usaha tidak akan mengkhianati hasil"; `/keahlian` tidak memuat Rust, Tuya, Python, MongoDB, Docker; halaman SmartRoom tidak memuat nama anggota tim.
  4. Kontak & tautan: `/kontak` menampilkan email, nomor WA, dan keempat sosial; semua tautan internal kembali 200; tautan eksternal sesuai whitelist per Proyek.
  5. Prestasi & Sertifikat: 3 Prestasi muncul di `/tentang` (nama resmi + capaian); `/sertifikat` menampilkan 2 sertifikat dengan tautan PDF yang merespons 200.
  6. SEO: setiap halaman punya title, meta description, canonical `https://www.ghaniyfadhilaltaf.my.id...`, OG/Twitter; JSON-LD valid (parse tanpa error) dengan Person/sameAs, WebSite, CreativeWork per Proyek, BreadcrumbList; `sitemap.xml` memuat semua rute kanonik; `robots.txt` & `llms.txt` tersedia dan benar.
  7. Aksesibilitas dasar: satu H1 per halaman, semua gambar punya alt non-kosong, skip link & navigasi keyboard, axe-core tanpa pelanggaran serius di Beranda, `/proyek`, satu Studi Kasus, `/keahlian`.
  8. Responsif: viewport 375px tidak ada overflow horizontal; menu mobile bisa dibuka dan dipakai bernavigasi.
- Build gate: lint + typecheck + build + Playwright harus hijau sebelum deploy. Lighthouse (Performance/SEO/Accessibility/Best Practices) dicek manual saat rilis; target ≥90 di mobile untuk Performance & SEO (best effort).
- Prior art: belum ada (repo baru); suite Playwright ini menjadi seam pertama repo.

## Out of Scope

- Artikel teknis/blog (fase 2) dan sistem kategori artikel.
- Tombol unduh CV & pembuatan CV.
- Versi bahasa Inggris / toggle bahasa.
- Contact form, backend, database, CMS, komentar, login.
- Dark mode, multi-tema, animasi 3D/berat, efek yang melanggar prinsip unslop (gradien ungu, glow, emoji dekoratif berlebihan).
- Menampilkan nama anggota tim SmartRoom; mempublikkan repo SmartRoom; merge branch SmartRoom.
- Sertifikat di luar yang tersedia (YCWC diunggah setelah fotonya ada; tidak ada placeholder kosong).
- Proyek lama Si-Taplan & Website Semarangan.
- Entri keahlian Rust, Tuya IR, Python, MongoDB, Docker.
- Jaminan peringkat #1 untuk "developer semarang", "junior developer", "website developer", "software engineer", "software developer" atau jaminan penyebutan oleh AI — ini target bertahap, bukan deliverable.
- Eksekusi perubahan profil eksternal atas nama pengguna (hanya draf + langkah); verifikasi Search Console (butuh akun pengguna; dipandu).
- Analitik pihak ketiga (Vercel Web Analytics dapat dipertimbangkan di fase 2).

## Further Notes

- Referensi visual: https://21st.dev/@laziekiki/templates/creative-portfolio-2 dan https://21st.dev/@themeocean/templates/matias-personal-portfolio-react-template (rujukan rasa, bukan untuk disalin).
- Baseline SEO saat riset: pencarian "Ghaniy Fadhil Altaf" menampilkan nama-nama mirip lain; "web developer semarang"/"developer semarang" dikuasai developer senior & software house; head term Tier 3 dikuasai job board. Ini dasar pemilihan Tier 1–3.
- Catatan konfirmasi kecil: MySQL tetap di daftar Keahlian sesuai plan; jika ternyata tidak pernah dipakai, cukup hapus dari data Keahlian. YCWC ditulis "Kategori Senior Developer" sesuai istilah pengguna; karya yang dilombakan belum disebut — tambahkan bila diinginkan. Foto sertifikat YCWC akan diberikan pengguna kemudian.
- FigCraft MCP tersedia di sesi implementasi; jika saat Fase 0 ternyata tidak tersedia, fallback-nya mockup HTML statis + screenshot untuk persetujuan.
- Istilah kanonik: **Proyek** (karya yang punya halaman studi kasus; 6), **Studi Kasus** (halaman `/proyek/[slug]`), **Prestasi** (capaian lomba; 3), **Sertifikat** (dokumen bukti di `/sertifikat`), **Kategori Keahlian** (kelompok keahlian di `/keahlian`), **Beranda** (`/`).
