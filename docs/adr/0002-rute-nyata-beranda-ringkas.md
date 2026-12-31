# ADR 0002: Rute nyata dan Beranda ringkas

## Konteks
Portofolio satu halaman mudah dibangun, tetapi sulit di-crawl per topik dan sulit ditautkan ke satu bagian tertentu. Sebaliknya, memecah semua isi ke halaman terpisah membuat Beranda kehilangan fungsi sebagai ringkasan.

## Keputusan
Setiap topik punya rute nyata: `/tentang`, `/proyek`, `/proyek/[slug]`, `/keahlian`, `/sertifikat`, `/kontak`. Navbar dan bottom nav menuju rute tersebut, bukan smooth-scroll. Beranda tetap memuat ringkasan semua topik, tetapi ringkas dan setiap section menaut ke halaman penuhnya.

## Konsekuensi
- Setiap topik punya URL kanonik, judul, dan metadata sendiri sehingga bisa diindeks dan dibagikan terpisah.
- Ada duplikasi copy ringan antara Beranda dan halaman penuh; itu disengaja dan dijaga tetap pendek agar tidak kanibalisasi SEO.
- Menambah topik baru berarti menambah rute dan satu entri navigasi, bukan menggulung satu halaman.
