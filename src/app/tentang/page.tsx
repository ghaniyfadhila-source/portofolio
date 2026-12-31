import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { AchievementList } from "@/components/records";
import { ArrowLink, Breadcrumb, Button, Meta } from "@/components/ui";
import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";
import { pageMeta } from "@/lib/seo";
import { achievementsLd, breadcrumbLd, personLd, websiteLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Tentang — Siswa PPLG SMKN 9 Semarang",
  description:
    "Ghaniy Fadhil Altaf, siswa PPLG SMKN 9 Semarang dan web developer di Semarang. Latar belakang, cara kerja, dan tiga prestasi lomba.",
  path: "/tentang",
  type: "profile",
});

export default function AboutPage() {
  return (
    <div className="pb-20 pt-10">
      <JsonLd
        data={[
          personLd,
          achievementsLd,
          websiteLd,
          breadcrumbLd([
            { label: "Beranda", href: "/" },
            { label: "Tentang", href: "/tentang" },
          ]),
        ]}
      />
      <div className="shell">
        <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Tentang" }]} />

        <header className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="label text-text-muted">Tentang</p>
            <h1 className="display mt-4 text-[clamp(2.5rem,6.5vw,5rem)]">
              Siswa PPLG yang membangun <em className="font-serif font-normal italic text-accent">produk</em>, bukan
              hanya tugas.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
              Nama saya {site.name}. Saya belajar pengembangan perangkat lunak di {site.school}, jurusan {site.major},
              dan menghabiskan sebagian besar waktu luang untuk proyek yang benar-benar dipakai orang.
            </p>
          </div>
          <figure className="justify-self-start md:justify-self-end">
            <Image
              src={site.photo}
              alt={site.photoAlt}
              width={720}
              height={720}
              priority
              sizes="(min-width: 768px) 320px, 240px"
              className="h-[240px] w-[240px] rounded-full object-cover md:h-[320px] md:w-[320px]"
            />
            <figcaption className="label mt-4 text-text-muted">{site.locationFull}</figcaption>
          </figure>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[14rem_1fr]">
          <dl className="space-y-5 md:sticky md:top-8 md:self-start">
            {[
              ["Sekolah", site.school],
              ["Jurusan", `${site.major} · ${site.schoolPeriod}`],
              ["Lokasi", site.location],
              ["Fokus", "Web & IoT"],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-border pt-3">
                <dt className="label text-text-muted">{label}</dt>
                <dd className="mt-1 text-sm">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-text-secondary">
            <p>
              Saya mulai dari HTML dan CSS di kelas, lalu tertarik pada bagian yang membuat halaman bergerak: state,
              API, dan perangkat. Sekarang saya mengerjakan dua jenis proyek. Yang pertama aplikasi web dengan React,
              Next.js, dan Laravel. Yang kedua perangkat IoT yang membaca sensor, kartu RFID, atau suhu ruangan, lalu
              berkomunikasi dengan server.
            </p>
            <p>
              Cara kerja saya: pahami masalahnya lebih dulu, bangun versi terkecil yang benar-benar dipakai, lalu
              rapikan sambil menuliskan keputusan yang sulit dijelaskan ulang. Saya lebih suka menyelesaikan satu alur
              sampai ujung daripada memulai lima fitur setengah jadi.
            </p>
            <p>
              Di luar kode, saya mengikuti lomba untuk menguji apakah yang saya bangun bisa dijelaskan ke orang lain.
              Tiga prestasi di bawah berasal dari lomba yang berbeda jenis: produk kewirausahaan, pengembangan web,
              dan kompetisi pemrograman.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/kontak">Hubungi saya</Button>
              <Button href="/proyek" variant="light">
                Lihat proyek
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-20" aria-labelledby="prestasi">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-border pt-5">
            <div>
              <p className="label text-text-muted">Prestasi</p>
              <h2 id="prestasi" className="display mt-3 text-3xl sm:text-4xl">
                Tiga lomba, tiga pelajaran
              </h2>
            </div>
            <Meta>{achievements.length} capaian</Meta>
          </div>
          <div className="mt-6">
            <AchievementList items={achievements} />
          </div>
        </section>

        <section className="mt-16 rounded-sm border border-border bg-surface p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">Cara saya memilih proyek</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Ada penggunanya",
                body: "Proyek yang jelas siapa pemakainya lebih mudah dinilai: apakah alurnya lebih cepat, lebih jelas, atau lebih murah.",
              },
              {
                title: "Ada bagian sulit",
                body: "Saya memilih proyek yang memaksa belajar hal baru, misalnya WebSocket, deteksi gestur, atau firmware.",
              },
              {
                title: "Bisa diselesaikan",
                body: "Ruang lingkup dipotong sampai bisa selesai dan diuji, bukan sekadar terlihat besar di daftar fitur.",
              },
            ].map((item) => (
              <li key={item.title} className="border-t border-border pt-4">
                <h3 className="label text-text-muted">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-6">
            <ArrowLink href="/proyek">Lihat keenam proyek</ArrowLink>
            <ArrowLink href="/keahlian">Keahlian dan buktinya</ArrowLink>
          </div>
        </section>

        <p className="label mt-12 text-text-muted">
          {projects.length} proyek · {achievements.length} prestasi · Semarang
        </p>
      </div>
    </div>
  );
}
