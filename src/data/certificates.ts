export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  number?: string;
  thumbnail: string;
  thumbnailAlt: string;
  pdf: string;
};

export const certificates: Certificate[] = [
  {
    title: "Jagoan Hosting Innovation Competition (JHIC) 2026",
    issuer: "Jagoan Hosting × Komdigi × Garuda Spark",
    date: "2026",
    number: undefined,
    thumbnail: "/images/sertifikat-jhic.webp",
    thumbnailAlt: "Sertifikat JHIC 2026 atas nama Ghaniy Fadhil Altaf, Web Development",
    pdf: "/sertifikat/sertifikat-jhic-2026.pdf",
  },
  {
    title: "Smart Room — Studentpreneur 2026",
    issuer: "Lomba Studentpreneur Tingkat Nasional, Lembaga Kewirausahaan UDINUS",
    date: "22–23 Desember 2026",
    number: undefined,
    thumbnail: "/images/sertifikat-studentpreneur.webp",
    thumbnailAlt: "Sertifikat Smart Room, Finalis Studentpreneur 2026 atas nama Ghaniy Fadhil Altaf",
    pdf: "/sertifikat/sertifikat-smart-room-2026.pdf",
  },
];
