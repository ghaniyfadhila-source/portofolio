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
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
};
