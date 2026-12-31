# Deploy ke Vercel dan verifikasi domain

Proyek Vercel yang ada sudah terhubung ke `ghaniyfadhila-source/portofolio`. Semua halaman statis; tidak ada environment variable yang diperlukan untuk fitur inti.

## 1. Push dan build

```bash
git push origin main
```

Vercel mendeteksi Next.js otomatis (`next build`). Build harus hijau tanpa konfigurasi tambahan. Kalau build gagal di Vercel tetapi lolos lokal, periksa versi Node di Project Settings → General → Node.js Version (gunakan 22.x atau lebih baru).

## 2. Domain

1. Vercel → Project → Settings → Domains.
2. Tambahkan `ghaniyfadhilaltaf.my.id` dan `www.ghaniyfadhilaltaf.my.id`.
3. Jadikan `www` sebagai domain utama (Primary), apex diarahkan ke `www` (Redirect).
4. Ikuti nilai DNS yang ditampilkan Vercel: `A 76.76.21.21` untuk apex (atau sesuai instruksi), `CNAME cname.vercel-dns.com` untuk `www`.
5. Tunggu sertifikat SSL terbit, lalu buka `https://ghaniyfadhilaltaf.my.id` dan pastikan dialihkan ke `https://www.ghaniyfadhilaltaf.my.id`.

## 3. Verifikasi produksi

Ganti `<host>` dengan `https://www.ghaniyfadhilaltaf.my.id`.

```bash
for path in / /tentang /proyek /proyek/skill-manager /proyek/kasir-cashless-skanilan \
  /proyek/isyaratkita /proyek/klinik-dr-alini /proyek/semarang-bakery /proyek/smart-room \
  /keahlian /sertifikat /kontak /sitemap.xml /robots.txt /llms.txt \
  /sertifikat/sertifikat-jhic-2026.pdf /sertifikat/sertifikat-smart-room-2026.pdf; do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "<host>$path")" "$path"
done
```

Semua harus `200`. Periksa juga:

- Lihat sumber halaman → ada `<script type="application/ld+json">` dengan `Person` dan `sameAs`.
- `view-source:<host>/` → canonical `https://www.ghaniyfadhilaltaf.my.id`.
- Buka satu studi kasus, pastikan gambar tampil (bukan kotak kosong) dan tautan keluar sesuai daftar.

## 4. Lighthouse produksi

Chrome DevTools → Lighthouse → Mobile → Performance, Accessibility, Best Practices, SEO. Catat skor dan tanggal di `docs/lighthouse.md`. Target ≥90 untuk Performance dan SEO (best effort, bergantung jaringan).

## 5. Catatan rilis

- Tanggal deploy:
- Commit:
- Skor Lighthouse mobile:
- Masalah yang ditemukan dan perbaikannya:
