# Panduan Google Search Console dan Bing Webmaster Tools

Langkah ini butuh akun pemilik domain. Agen tidak bisa menyelesaikannya; ikuti urutan di bawah sekali, lalu simpan catatan hasilnya di bagian akhir.

Peringkat #1 untuk kata kunci umum dan penyebutan oleh AI **tidak dijamin**. Tujuan langkah ini adalah memastikan halaman terindeks dan muncul untuk pencarian nama sendiri.

## Google Search Console

1. Buka <https://search.google.com/search-console>, masuk dengan akun Google pemilik.
2. Add property → **Domain** → isi `ghaniyfadhilaltaf.my.id` (tanpa `https://`, tanpa `www`). Cara Domain mencakup apex dan www sekaligus.
3. Salin nilai `TXT` yang diberikan, tambahkan di DNS registrar sebagai record `TXT` pada nama `@`. Tunggu beberapa menit sampai 1 jam.
4. Klik Verify. Kalau gagal, cek propagasi: `dig +short TXT ghaniyfadhilaltaf.my.id`.
5. Sitemaps → Add a new sitemap → `sitemap.xml` → Submit. Status harus "Success" dan jumlah URL 12.
6. URL Inspection → tempel URL beranda → Request Indexing. Ulangi untuk `/proyek`, `/tentang`, `/keahlian`, `/sertifikat`, `/kontak`, dan tiap `/proyek/<slug>`.
7. Setelah 3–7 hari, cek Pages → Indexed. Halaman yang "Discovered – currently not indexed" biasanya hanya butuh waktu atau tautan internal tambahan.

## Bing Webmaster Tools

1. Buka <https://www.bing.com/webmasters>, masuk dengan akun Microsoft.
2. Add site → `https://www.ghaniyfadhilaltaf.my.id`.
3. Pilih verifikasi termudah: **Import from Google Search Console** (kalau GSC sudah terverifikasi), atau tambahkan `TXT`/`CNAME` sesuai instruksi.
4. Sitemaps → Submit sitemap → `https://www.ghaniyfadhilaltaf.my.id/sitemap.xml`.
5. URL Submission → kirim URL yang sama seperti daftar GSC.

## Setelah verifikasi

- Cek berkala (2 minggu sekali) untuk error crawl, halaman 404 tak sengaja, atau penurunan impresi.
- Jangan menambahkan kata kunci berulang di halaman; perbaiki judul dan isi yang benar-benar relevan.
- Pantau kueri nama sendiri, "web developer Semarang", dan nama proyek.

## Catatan hasil (isi setelah dijalankan)

- Tanggal verifikasi GSC:
- Metode verifikasi GSC:
- Status sitemap GSC:
- Jumlah URL terindeks (tanggal):
- Tanggal verifikasi Bing:
- Status sitemap Bing:
- Catatan lain:
