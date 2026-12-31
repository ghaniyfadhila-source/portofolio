export type Achievement = {
  title: string;
  result: string;
  work?: { label: string; href: string };
  organizer: string;
  date: string;
};

export const achievements: Achievement[] = [
  {
    title: "Lomba Studentpreneur Tingkat Nasional 2026",
    result: "Finalis",
    work: { label: "Smart Room", href: "/proyek/smart-room" },
    organizer: "Lembaga Kewirausahaan UDINUS",
    date: "22–23 Desember 2026",
  },
  {
    title: "Jagoan Hosting Innovation Competition (JHIC) 2026",
    result: "Quarter Finalist — Web Development",
    organizer: "Jagoan Hosting × Komdigi × Garuda Spark",
    date: "12 September – 30 November 2026",
  },
  {
    title: "Young Coders World Cup (YCWC) 2026",
    result: "Tahap Lokal — Juara 3 & Juara Favorit, Kategori Senior Developer",
    organizer: "Timedoor Academy",
    date: "2026",
  },
];
