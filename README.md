# Portofolio Ghaniy Fadhil Altaf

Situs portofolio statis: Next.js App Router, React, TypeScript, Tailwind CSS. Semua halaman di-prerender saat build; data konten ada di repo, tanpa CMS dan tanpa database.

**Produksi:** <https://www.ghaniyfadhilaltaf.my.id>

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run gate       # lint + typecheck + build + Playwright
```

`npm run test` memakai build produksi yang sudah ada (`next build` dulu, lalu `next start`).

## Struktur

```
src/app/                 rute App Router (Beranda, tentang, proyek, keahlian, sertifikat, kontak)
src/components/          navbar, footer, kartu proyek, kartu sertifikat, komponen UI
src/data/                sumber kebenaran konten: profil, proyek, prestasi, sertifikat, keahlian
src/lib/schema.ts        JSON-LD
tests/site.spec.ts       suite Playwright (rute, konten, klaim, SEO, aksesibilitas, responsif)
public/images/           foto dan tangkapan layar
public/sertifikat/       berkas PDF sertifikat
docs/adr/                keputusan arsitektur
GLOSSARY.md              istilah kanonik
```

## Menambah konten

Tambahkan entri di modul `src/data/`. Proyek baru otomatis muncul di Beranda, `/proyek`, sitemap, dan `llms.txt` setelah `slug`, studi kasus, dan gambar disiapkan.

## Deploy

Vercel mendeteksi Next.js otomatis. Langkah domain dan verifikasi produksi ada di [`docs/deploy-vercel.md`](docs/deploy-vercel.md), panduan mesin pencari di [`docs/search-console-bing.md`](docs/search-console-bing.md).

## Lisensi

Isi, foto, dan studi kasus milik Ghaniy Fadhil Altaf. Kode boleh dibaca sebagai rujukan belajar; jangan menerbitkan ulang konten atau foto tanpa izin.
