export type OutLink = {
  label: string;
  href: string;
  kind: "demo" | "source" | "package";
};

export type CaseSection = {
  id: string;
  title: string;
  body: string[];
};

export type Project = {
  slug: string;
  title: string;
  context: "Proyek Pribadi" | "Proyek Sekolah" | "Tugas Sekolah" | "Lomba";
  role: string;
  year: string;
  status: string;
  summary: string;
  lead: string;
  stack: string[];
  image: { src: string; alt: string; caption: string };
  links: OutLink[];
  sections: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: "skill-manager",
    title: "Skill Manager",
    context: "Proyek Pribadi",
    role: "Solo",
    year: "2026",
    status: "Rilis npm v0.1.3",
    summary:
      "Alat lokal untuk menyimpan satu Library skill AI sebagai sumber kebenaran, lalu memasang salinannya ke banyak harness sekaligus.",
    lead: "Satu gudang pusat untuk skill AI yang dipakai lintas harness, dengan deteksi drift dan pemasangan multi-target.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Hono", "Node.js"],
    image: {
      src: "/images/skill-manager.webp",
      alt: "Tangkapan layar Skill Manager: daftar skill di Library, provenance git, dan status pemasangan di harness antigravity",
      caption: "Library lokal, provenance git, dan status pemasangan per harness.",
    },
    links: [
      { label: "Source GitHub", href: "https://github.com/ghaniyfadhila-source/skill-manager", kind: "source" },
      { label: "Paket npm", href: "https://www.npmjs.com/package/@ghaniy_fadhil/skill-manager", kind: "package" },
    ],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "Skill Manager adalah perkakas baris perintah dengan antarmuka peramban lokal untuk mengelola skill AI yang dipakai banyak harness pengkodean. Setiap harness punya folder skill sendiri, misalnya Claude Code, opencode, Google Antigravity, dan folder bersama. Kalau skill yang sama dipakai di beberapa harness, salinannya berlipat dan perlahan berbeda isi karena diedit di tempat masing-masing.",
          "Aplikasi ini menyimpan satu salinan kanonik di Library miliknya, lalu menyalinnya ke folder harness yang dipilih. Library menjadi sumber kebenaran: ketika salinan di harness berubah, aplikasi bisa memberi tahu dan mengembalikannya.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Tanpa sumber kebenaran, tidak ada yang tahu versi skill mana yang benar. Menyalin manual juga berisiko menimpa skill lama buatan pengguna, dan pemasangan ke folder bersama mengubah skill yang terlihat oleh banyak harness sekaligus.",
          "Tujuannya sederhana: satu tempat untuk menyimpan, memasang, mencabut, dan memeriksa kesehatan skill lintas harness. Semua berjalan di 127.0.0.1, tanpa akun, tanpa server daring, dan tanpa telemetri, sementara operasi berisiko harus meminta persetujuan lebih dulu.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Impor menerima folder lokal, URL git, atau berkas zip, lengkap dengan pratinjau isi dan penanda risiko sebelum apa pun disimpan. Pemasangan bisa menargetkan beberapa harness dalam satu perintah, dan pencabutan dilakukan per harness tanpa menyentuh Library.",
          "Deteksi drift membandingkan hash salinan harness dengan Library, lalu menawarkan pilihan mengembalikan atau mengadopsi perubahan. Perintah doctor melaporkan salinan hilang, direktori asing, dan sisa berkas sementara. Dependensi npm atau uv hanya ditampilkan dan dijalankan setelah disetujui.",
          "Antarmuka webnya adalah server Hono kecil yang dibuka dengan token sekali pakai di alamat lokal. Menambah harness baru cukup menambah satu berkas JSON di folder adapter, tanpa menulis kode.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Tantangan terbesar bukan menyalin berkas, melainkan tidak merusak apa pun. Folder asing tidak pernah ditimpa: kalau folder tujuan sudah ada tapi bukan hasil Skill Manager, pemasangan ditolak dengan kode galat yang jelas. Grup shared juga butuh konfirmasi eksplisit karena satu operasi dapat mengubah skill di banyak harness.",
          "Ketahanan data diuji dengan sengaja: kalau state.json rusak, berkas lama diganti nama dan diganti state kosong, sedangkan folder library tetap utuh. Prinsipnya, cakram adalah kebenaran dan state hanya indeks. Semua perintah juga menerima keluaran JSON agar bisa dipakai skrip dan pengujian.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "Paket terbit di npm sebagai @ghaniy_fadhil/skill-manager versi 0.1.3 dan bisa dijalankan tanpa instalasi global lewat npx. Antarmuka webnya dibangun dengan React 19, TypeScript, Vite, dan Tailwind CSS, sedangkan sisi server memakai Hono dan validasi Zod.",
          "Proyek ini melatih hal yang jarang muncul di tugas sekolah: merancang batas keamanan untuk alat yang menulis ke berkas pengguna, menjaga idempotensi, dan membuat galat yang bisa ditindaklanjuti. Pengembangan berikutnya diarahkan ke penambahan adapter baru dan pengujian alur pemasangan di lebih banyak sistem operasi.",
        ],
      },
    ],
  },
  {
    slug: "kasir-cashless-skanilan",
    title: "Kasir Cashless Skanilan",
    context: "Proyek Sekolah",
    role: "Solo",
    year: "2026",
    status: "Selesai · demo tidak dipublikasikan",
    summary:
      "Sistem kasir cashless untuk kantin sekolah: kasir membuat tagihan, siswa menempelkan kartu RFID, dan status transaksi muncul real-time.",
    lead: "Kasir sekolah tanpa uang tunai, menghubungkan panel Livewire, API perangkat, dan firmware pembaca kartu RFID.",
    stack: ["Laravel 11", "Filament v3", "Livewire", "Laravel Reverb", "PostgreSQL", "ESP8266", "RFID RC522", "PlatformIO"],
    image: {
      src: "/images/kasir-cashless.webp",
      alt: "Tangkapan layar panel kasir Kasir Cashless Skanilan: daftar produk, keranjang, dan status menunggu tap kartu",
      caption: "Panel kasir membuat tagihan, lalu menunggu tap kartu siswa.",
    },
    links: [
      { label: "Source GitHub", href: "https://github.com/ghaniyfadhila-source/kasir-skanilan3", kind: "source" },
    ],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "Kasir Cashless Skanilan adalah sistem pembayaran kantin sekolah berbasis kartu RFID. Kasir memilih produk di panel web, sistem membuat transaksi berstatus menunggu, siswa menempelkan kartu ke perangkat, dan status transaksi berubah menjadi berhasil atau gagal dalam hitungan detik.",
          "Perangkat kerasnya memakai ESP8266 dengan pembaca RFID RC522, layar LCD, dan buzzer sebagai penanda hasil. Seluruh alur diikat oleh aplikasi Laravel 11 dengan panel admin Filament dan kanal WebSocket Laravel Reverb.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Transaksi tunai di kantin sekolah lambat: uang receh, kembalian, dan pencatatan manual membuat antrean panjang saat jam istirahat. Pencatatan yang tersebar juga menyulitkan rekap penjualan dan pengecekan saldo siswa.",
          "Targetnya satu alur yang cepat dan bisa diaudit: kasir tidak perlu menghitung uang, siswa cukup menempelkan kartu, dan setiap transaksi tercatat di basis data dengan status yang jelas. Perangkat harus bisa mendaftar sendiri, melaporkan kondisi, dan pulih saat jaringan bermasalah.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Panel kasir dibangun dengan Livewire di halaman admin: pilih produk, buat transaksi, lalu tunggu tap kartu. Halaman ini memantau status transaksi lewat WebSocket sehingga tidak perlu memuat ulang. Filament menangani data master produk, siswa, kartu, dan laporan penjualan.",
          "Sisi perangkat memakai API khusus dengan token perangkat dan pembatasan laju permintaan. Endpoint mencakup pendaftaran perangkat, pengecekan transaksi tertunda, pemrosesan tap, heartbeat, pembuatan transaksi, status, pembatalan, dan kanal WebSocket untuk dorongan status real-time.",
          "Firmware berjalan sebagai mesin status: boot, menyambung WiFi lewat captive portal, mendaftar ke API untuk mendapat token, idle dengan layar siap, menunggu tap selama tiga puluh detik, memproses, lalu memberi umpan suara dan tampilan sebelum kembali idle. Kegagalan jaringan dicoba ulang tiga kali sebelum kembali ke awal.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Menyinkronkan dua dunia yang berbeda kecepatan adalah bagian tersulit. Panel web menunggu, perangkat menunggu, dan keduanya harus sepakat kapan transaksi kedaluwarsa atau dibatalkan. Solusinya adalah transaksi berstatus yang eksplisit, batas waktu tunggu, dan pembatalan hanya oleh kasir pemilik atau admin.",
          "Keamanan perangkat juga krusial karena endpoint dapat dipanggil dari luar jaringan sekolah. Setiap perangkat memakai token sendiri, semua endpoint dibatasi laju, dan transaksi hanya boleh dibuat oleh konsol yang memintanya. Di sisi perangkat, WiFiManager menangani penyiapan jaringan tanpa menanam kata sandi di firmware.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "Hasilnya adalah alur kasir yang utuh dari panel sampai firmware: pembuatan tagihan, tap kartu, umpan balik di perangkat, dan status real-time di layar kasir. Basis data berjalan di SQLite untuk pengembangan dan PostgreSQL untuk penggunaan bersama.",
          "Proyek ini menjadi latihan integrasi paling padat yang saya kerjakan: Laravel, Livewire, WebSocket, API ber-token, dan firmware ESP8266 dalam satu sistem. Demo publik tidak disediakan karena sistem terhubung ke data siswa dan perangkat fisik sekolah; kode sumber tersedia di GitHub.",
        ],
      },
    ],
  },
  {
    slug: "isyaratkita",
    title: "IsyaratKita",
    context: "Proyek Pribadi",
    role: "Solo",
    year: "2026",
    status: "Live",
    summary:
      "Penerjemah dua arah antara Bahasa Isyarat SIBI dan suara atau teks, memakai kamera, MediaPipe, dan penjelasan dari Gemini.",
    lead: "Menjembatani teman Tuli dan teman dengar lewat isyarat tangan, suara, dan teks dalam satu halaman web.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "MediaPipe Tasks Vision", "Gemini API", "Web Speech API"],
    image: {
      src: "/images/isyaratkita.webp",
      alt: "Tangkapan layar beranda IsyaratKita: judul penerjemah Bahasa Isyarat SIBI dan navigasi ke mode terjemahan serta kamus",
      caption: "Beranda IsyaratKita: pintu masuk penerjemah dua arah dan kamus SIBI.",
    },
    links: [
      { label: "Demo", href: "https://www.isyaratkita.web.id/", kind: "demo" },
      { label: "Source GitHub", href: "https://github.com/ghaniyfadhila-source/IsyaratKita", kind: "source" },
    ],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "IsyaratKita adalah aplikasi web penerjemah dua arah antara Bahasa Isyarat Indonesia (SIBI) dan suara atau teks. Satu arah mengubah ucapan dan tulisan menjadi rangkaian kartu peragaan isyarat, arah lain membaca gerakan tangan dari kamera dan mengubahnya menjadi kata, lalu membacakannya dengan suara.",
          "Semua pemrosesan kamera berjalan di peramban memakai MediaPipe Tasks Vision. Tidak ada video yang dikirim ke server, sehingga privasi pengguna tetap terjaga dan aplikasi bisa berjalan sebagai situs statis.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Komunikasi antara teman Tuli dan teman dengar sering bergantung pada juru isyarat yang tidak selalu ada. Alat penerjemah yang tersedia umumnya berbayar, memerlukan aplikasi terpisah, atau hanya mendukung satu arah.",
          "Tujuannya adalah satu halaman web yang bisa dibuka siapa saja: menerjemahkan kalimat menjadi isyarat, membaca isyarat menjadi teks dan suara, serta menyediakan kamus SIBI sebagai rujukan. Aplikasi juga harus ramah aksesibilitas, karena penggunanya justru kelompok yang paling sering terhambat antarmuka yang buruk.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Mode pertama menerima suara lewat Web Speech API atau teks yang diketik, lalu memecah kalimat menjadi kata utuh dan ejaan alfabetis. Hasilnya tampil sebagai kartu peragaan yang bisa diputar otomatis dengan pengatur kecepatan.",
          "Mode kedua memakai kamera. MediaPipe membaca 21 titik koordinat tangan, lalu aplikasi mengenali alfabet statis A sampai Z dan sejumlah isyarat dinamis seperti J, Z, halo, ya, tidak, terima kasih, dan bagus. Gestur yang ditahan selama 0,8 detik otomatis dirangkai menjadi kata, dan hasil akhirnya dibacakan dengan text-to-speech Bahasa Indonesia.",
          "Gemini AI Vision dipakai sebagai pemeriksa: pengguna dapat meminta umpan balik atas posisi tangan dan kelengkungan jari, lalu mendapat tips koreksi. Kamus SIBI interaktif memuat alfabet beserta panduan posisi jari, ditambah kosakata sehari-hari yang bisa dicari. Riwayat terjemahan disimpan di localStorage.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Isyarat dinamis jauh lebih sulit daripada isyarat statis. Bentuk tangan yang sama bisa berarti berbeda saat bergerak, sehingga aplikasi menghitung energi gerak dan lintasan titik tangan, bukan hanya pose akhir. Pencahayaan ruangan dan latar belakang yang ramai juga menurunkan akurasi, jadi antarmuka perlu memberi petunjuk posisi kamera yang jelas.",
          "Menjaga latensi tetap rendah menuntut pemrosesan di sisi klien dan pembatasan jumlah inferensi per detik. Di sisi lain, dua arah terjemahan berarti dua model data berbeda, dan keduanya harus memakai kamus SIBI yang sama agar hasil konsisten.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "IsyaratKita sudah live di isyaratkita.web.id dan dapat dipakai langsung dari peramban ponsel maupun desktop. Aplikasi mencakup dua arah terjemahan, kamus, riwayat lokal, dan pemeriksaan gestur dengan Gemini.",
          "Proyek ini mengajarkan saya menyeimbangkan kecerdasan buatan dengan pengalaman pengguna: model yang akurat tetap tidak berguna kalau pengguna tidak tahu harus menaruh tangan di mana. Pengembangan berikutnya diarahkan ke kosakata isyarat yang lebih luas dan kalibrasi kamera yang lebih ramah pemula.",
        ],
      },
    ],
  },
  {
    slug: "klinik-dr-alini",
    title: "Klinik Dr. Alini",
    context: "Tugas Sekolah",
    role: "Solo",
    year: "2026",
    status: "Live",
    summary:
      "Situs profil klinik dr. Alini Hafiz, SpOG(K)-KFM: profil dokter, layanan dan biaya, galeri, kontak, serta rancangan antrian online.",
    lead: "Informasi praktik dokter spesialis obstetri dan ginekologi dalam situs multi-halaman yang ringan.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: {
      src: "/images/klinik-dr-alini.webp",
      alt: "Tangkapan layar beranda Klinik Dr. Alini Hafiz: nama dokter spesialis, foto, dan navigasi layanan",
      caption: "Beranda klinik: identitas dokter dan jalan cepat ke layanan.",
    },
    links: [
      { label: "Demo", href: "https://klinik-dr-alini.vercel.app/", kind: "demo" },
      { label: "Source GitHub", href: "https://github.com/ghaniyfadhila-source/klinikDrAlini", kind: "source" },
    ],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "Klinik Dr. Alini adalah situs profil praktik dr. Alini Hafiz, SpOG(K)-KFM, dokter spesialis obstetri dan ginekologi. Situs memuat profil dokter, daftar layanan beserta biaya, galeri, halaman kontak, dan satu halaman yang menjelaskan rancangan pendaftaran antrian online.",
          "Situs dibangun tanpa framework: HTML, CSS, dan JavaScript murni yang dipecah menjadi beberapa halaman dan di-deploy ke Vercel. Tujuannya adalah tugas sekolah yang menuntut struktur informasi lengkap tanpa bantuan generator.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Pasien membutuhkan informasi praktik yang jelas sebelum datang: siapa dokternya, layanan apa yang tersedia, berapa biayanya, kapan jadwalnya, dan bagaimana menghubungi klinik. Informasi yang tersebar di unggahan media sosial menyulitkan pasien membandingkan dan memutuskan.",
          "Tugas ini meminta satu situs yang menjawab pertanyaan tersebut sekaligus menunjukkan pemahaman alur layanan kesehatan, termasuk gambaran pendaftaran antrian online yang belum tentu langsung diterapkan di klinik.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Beranda memperkenalkan dokter dan navigasi utama. Halaman profil memuat latar pendidikan dan keahlian, halaman layanan merinci tindakan dan biaya, halaman galeri menampilkan foto fasilitas, dan halaman kontak menyediakan alamat serta kanal komunikasi.",
          "Halaman backend menjelaskan rancangan antrian online: pasien mengambil nomor, mengisi data, lalu menerima estimasi waktu tunggu, sementara petugas memantau daftar antrean. Rancangan ini ditulis sebagai penjelasan alur, bukan sistem yang berjalan, supaya batas antara konsep dan implementasi tetap jujur.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Tanpa framework, setiap halaman harus mengulang struktur navigasi dan gaya. Menjaga konsistensi di lima halaman berarti disiplin pada kelas CSS dan urutan elemen, karena tidak ada komponen yang bisa dipakai ulang secara otomatis.",
          "Galeri berisi banyak foto berukuran besar, jadi tata letak dan ukuran gambar harus diatur agar halaman tetap ringan. Saya juga membiasakan diri memeriksa hierarki heading dan teks alternatif gambar, karena situs layanan kesehatan harus bisa dibaca semua orang, termasuk lewat pembaca layar.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "Situs berjalan live di Vercel dan seluruh halaman dapat dibuka dari navigasi. Source tersedia di GitHub sebagai rujukan tugas.",
          "Proyek ini terlihat sederhana, tetapi mengajarkan dasar yang sering terlewat: struktur informasi, konsistensi visual tanpa alat bantu, dan kejujuran dalam memisahkan rancangan dari fitur yang benar-benar ada.",
        ],
      },
    ],
  },
  {
    slug: "semarang-bakery",
    title: "Semarang Bakery",
    context: "Tugas Sekolah",
    role: "Solo",
    year: "2026",
    status: "Live",
    summary:
      "Landing page toko roti dengan katalog produk, cerita toko, dan riwayat pesanan, dibangun dari HTML, CSS, dan JavaScript.",
    lead: "Halaman katalog untuk toko roti lokal: produk terlaris, cerita toko, dan pesanan dalam satu gulir.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: {
      src: "/images/semarang-bakery.webp",
      alt: "Tangkapan layar beranda Semarang Bakery: judul besar, foto roti, dan katalog produk terlaris",
      caption: "Beranda Semarang Bakery dengan katalog produk dan foto asli.",
    },
    links: [
      { label: "Demo", href: "https://tokorotifadhil.vercel.app/", kind: "demo" },
      { label: "Source GitHub", href: "https://github.com/ghaniyfadhila-source/tokoroti", kind: "source" },
    ],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "Semarang Bakery adalah landing page untuk toko roti lokal. Halaman ini menampilkan produk terlaris, cerita toko, produk spesial, dan riwayat pesanan, semuanya dalam satu halaman yang bisa digulir dari atas ke bawah.",
          "Sama seperti tugas klinik, proyek ini dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework atau proses build, lalu di-deploy ke Vercel.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Toko roti kecil sering hanya mengandalkan unggahan media sosial. Foto produk tenggelam oleh unggahan baru, daftar harga sulit dicari, dan calon pembeli harus bertanya satu per satu.",
          "Tujuannya adalah satu halaman yang langsung menjawab tiga hal: roti apa yang dijual, seperti apa tokonya, dan bagaimana cara memesan. Halaman harus enak dibaca di ponsel karena sebagian besar pembeli membuka tautan dari pesan singkat.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Bagian pembuka memakai judul besar dan foto roti sebagai daya tarik utama. Katalog produk terlaris menampilkan nama, deskripsi singkat, dan harga, diikuti bagian tentang toko dan produk spesial untuk pesanan khusus seperti kue ulang tahun dan kue lapis.",
          "Riwayat pesanan memberi gambaran bagaimana pesanan dicatat, sementara JavaScript menangani interaksi ringan seperti menu dan animasi hover pada kartu produk. Efek gerak dibuat halus dan singkat agar tidak mengganggu pembacaan.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Tantangan utamanya adalah menata lebih dari sepuluh foto produk agar halaman tetap ringan dan rapi. Tanpa sistem grid dari framework, saya mengatur sendiri kolom, jarak, dan rasio gambar, lalu memastikan tata letak tidak pecah di layar kecil.",
          "Konsistensi tipografi juga menuntut perhatian: satu halaman panjang mudah terasa berantakan kalau ukuran judul dan jarak antar bagian tidak mengikuti pola yang sama.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "Halaman berjalan live di tokorotifadhil.vercel.app dan seluruh bagian dapat diakses dari satu gulir. Source tersedia di GitHub.",
          "Proyek ini melatih selera visual dan dasar tata letak yang kemudian saya bawa ke proyek yang lebih besar: hierarki yang jelas, foto sebagai bukti, dan halaman yang tetap nyaman di ponsel.",
        ],
      },
    ],
  },
  {
    slug: "smart-room",
    title: "SmartRoom",
    context: "Lomba",
    role: "Tim (semua peran)",
    year: "2026",
    status: "Finalis Studentpreneur 2026",
    summary:
      "Sistem monitoring dan kontrol suhu ruangan: backend Rust, perangkat ESP8266 dengan sensor DHT11, dashboard admin dan pelanggan, plus asisten WhatsApp AI.",
    lead: "Ruangan yang mengatur suhunya sendiri, dari firmware sampai dashboard dan asisten WhatsApp.",
    stack: ["Rust", "Axum", "Askama", "PostgreSQL", "ESP8266", "DHT11", "WhatsApp AI (WAHA)", "9Router"],
    image: {
      src: "/images/smart-room.webp",
      alt: "Tangkapan layar dashboard admin SmartRoom: menu pelanggan, room dan hardware, WhatsApp, serta pemakaian token LLM",
      caption: "Dashboard admin: pelanggan, room dan hardware, serta pemantauan WhatsApp.",
    },
    links: [],
    sections: [
      {
        id: "ringkasan",
        title: "Ringkasan",
        body: [
          "SmartRoom adalah sistem monitoring dan pengendalian suhu ruangan yang menghubungkan perangkat keras, server web, dan asisten percakapan. Perangkat ESP8266 dengan sensor DHT11 mengirim pembacaan suhu dan kelembapan, server menyimpannya di PostgreSQL, dan pengguna memantau serta mengubah mode lewat dashboard.",
          "Proyek ini dikerjakan untuk Lomba Studentpreneur Tingkat Nasional 2026 dan menjadi finalis. Saya mengerjakan semua peran dalam tim, dari backend dan antarmuka sampai firmware.",
        ],
      },
      {
        id: "masalah",
        title: "Masalah & tujuan",
        body: [
          "Ruangan yang dipakai untuk belajar, bekerja, atau menginap sering terlalu panas atau terlalu dingin, sementara pendingin dijalankan manual. Akibatnya pemakaian listrik boros dan suhu tidak pernah benar-benar sesuai kebutuhan.",
          "Tujuannya adalah sistem yang bisa memantau suhu secara terus-menerus, menjalankan pendingin berdasarkan jadwal atau ambang suhu, dan memberi kendali jarak jauh tanpa harus membuka aplikasi khusus. Karena target penggunanya rumah tangga dan kos, biaya pemakaian listrik juga perlu ditampilkan agar keputusan pemakaian lebih sadar.",
        ],
      },
      {
        id: "solusi",
        title: "Solusi & fitur",
        body: [
          "Backend ditulis dengan Rust memakai Axum dan template Askama, dengan PostgreSQL sebagai basis data. Ada dua jenis akun: admin yang mengelola perangkat dan pelanggan, serta pelanggan yang memantau ruangan miliknya sendiri.",
          "Dashboard menampilkan suhu dan kelembapan terkini, riwayat pembacaan, mode operasi, dan estimasi daya. Tiga mode tersedia: Manual untuk menyalakan atau mematikan pendingin langsung, Schedule untuk mengikuti jadwal, dan Temperature untuk menjaga ambang suhu tertentu.",
          "Firmware pada ESP8266 membaca sensor DHT11 dan berkomunikasi dengan server. Selain dashboard, pengguna dapat bertanya dan memberi perintah lewat WhatsApp melalui integrasi WhatsApp AI berbasis WAHA dengan 9Router sebagai lapisan model, misalnya menanyakan suhu ruangan atau mengganti mode.",
        ],
      },
      {
        id: "tantangan",
        title: "Tantangan",
        body: [
          "Menyatukan perangkat, server, dan kanal percakapan menuntut kesepakatan kontrak data yang ketat. Pembacaan sensor harus tervalidasi sebelum disimpan, dan perintah dari WhatsApp harus melewati otorisasi yang sama ketatnya dengan dashboard, karena nomor telepon mudah dipalsukan bila tidak diverifikasi.",
          "Estimasi daya juga bukan angka tunggal: durasi pemakaian, daya perangkat, dan tarif listrik harus dihitung konsisten agar tampilan biaya tidak menyesatkan. Penjadwalan memakai zona waktu yang benar supaya jadwal tidak bergeser.",
        ],
      },
      {
        id: "hasil",
        title: "Hasil & status",
        body: [
          "SmartRoom menjadi finalis Lomba Studentpreneur Tingkat Nasional 2026 yang diselenggarakan Lembaga Kewirausahaan UDINUS pada 22–23 Desember 2026. Sistem mencakup dashboard admin dan pelanggan, tiga mode operasi, estimasi daya, serta asisten WhatsApp.",
          "Repository bersifat privat karena memuat konfigurasi perangkat dan data pelanggan, sehingga tidak ada tautan demo atau sumber di halaman ini. Proyek ini mengajarkan saya bahwa produk IoT yang baik adalah produk yang bisa dipercaya: data akurat, akses terkendali, dan biaya yang transparan.",
        ],
      },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
};
