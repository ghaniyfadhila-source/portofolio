# ADR 0001: Next.js static-first

## Konteks
Portofolio ini menyajikan konten yang jarang berubah: profil, enam studi kasus, tiga prestasi, dua sertifikat, dan daftar keahlian. Tidak ada login, komentar, formulir, atau data pengguna. Kebutuhan sebenarnya adalah halaman cepat, mudah di-crawl, dan murah dirawat.

## Keputusan
Memakai Next.js App Router dengan React dan TypeScript, dan menghasilkan semua halaman sebagai HTML statis saat build. Tidak ada database, API route dinamis, CMS, atau serverless function untuk fitur inti. Satu-satunya route handler dinamis adalah `llms.txt`, dan itu pun di-prerender statis.

## Konsekuensi
- Deploy cukup `next build`, cocok untuk Vercel tanpa environment variable.
- Konten berubah lewat commit, bukan panel admin; setiap perubahan melewati review dan riwayat git.
- Tidak ada biaya server atau risiko data bocor karena tidak ada backend.
- Kalau nanti butuh komentar, pencarian, atau formulir, keputusan ini harus ditinjau ulang (kemungkinan menambah layanan eksternal, bukan server sendiri).
