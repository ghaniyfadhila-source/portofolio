import Image from "next/image";
import Link from "next/link";
import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { site, intro } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { JsonLd } from "@/components/json-ld";
import { AchievementList, CertificateCard } from "@/components/records";
import { ProjectCard } from "@/components/project-card";
import { ArrowLink, Button, Chip, Meta, SectionHeader } from "@/components/ui";
import { personLd, websiteLd } from "@/lib/schema";

const ticker = [
  "Full-Stack Web Developer",
  "IoT",
  "React & Next.js",
  "Laravel",
  "Semarang",
  "PPLG SMKN 9 Semarang",
];

export default function HomePage() {
  const [featured, ...rest] = projects;
  const cards = rest.slice(0, 2);
  const rows = rest.slice(2);

  return (
    <>
      <JsonLd data={[personLd, websiteLd]} />
      <section className="shell grid gap-12 pb-16 pt-12 md:grid-cols-[1.35fr_1fr] md:items-end md:pb-20 md:pt-20">
        <div>
          <p className="label text-text-muted">Portofolio 2026 · {site.location}</p>
          <h1 className="mt-6">
            <span className="label block text-text-secondary">{site.name}</span>
            <span className="display mt-4 block text-[clamp(2.75rem,7vw,5.75rem)]">
              Full-Stack
              <br />
              Web Developer <em className="font-serif font-normal italic text-accent">&</em> IoT
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            {intro} Siswa PPLG {site.school}, {site.location}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/proyek">Lihat 6 proyek</Button>
            <Button href="/kontak" variant="light">
              Hubungi saya
            </Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-5">
            <div>
              <dt className="label text-text-muted">Status</dt>
              <dd className="mt-1 text-sm leading-snug">Siswa PPLG SMKN 9 Semarang</dd>
            </div>
            <div>
              <dt className="label text-text-muted">Lokasi</dt>
              <dd className="mt-1 text-sm leading-snug">Semarang</dd>
            </div>
            <div>
              <dt className="label text-text-muted">Fokus</dt>
              <dd className="mt-1 text-sm leading-snug">Web & IoT</dd>
            </div>
          </dl>
        </div>
        <figure className="justify-self-center md:justify-self-end">
          <Image
            src={site.photo}
            alt={site.photoAlt}
            width={720}
            height={720}
            priority
            sizes="(min-width: 768px) 360px, 280px"
            className="h-[260px] w-[260px] rounded-full object-cover md:h-[340px] md:w-[340px]"
          />
          <figcaption className="label mt-4 text-center text-text-muted md:text-right">
            {site.name} · {site.role}
          </figcaption>
        </figure>
      </section>

      <div className="overflow-hidden border-y border-ink bg-ink py-3 text-on-ink" aria-hidden="true">
        <div className="ticker flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-10">
              {ticker.map((item) => (
                <span key={`${copy}-${item}`} className="label">
                  {item} <span className="text-accent-on-dark">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="shell mt-16" aria-labelledby="proyek-beranda">
        <SectionHeader index="01" title="Proyek" href="/proyek" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProjectCard project={featured} index={0} variant="featured" />
          </div>
          <ProjectCard project={cards[0]} index={1} />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <ProjectCard project={cards[1]} index={2} />
          <div className="lg:col-span-2">
            {rows.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i + 3} variant="row" />
            ))}
            <div className="border-t border-border" />
          </div>
        </div>
      </section>

      <section className="mt-20 bg-ink py-16 text-on-ink md:py-20" aria-labelledby="prestasi-beranda">
        <div className="shell">
          <SectionHeader index="02" title="Prestasi" href="/tentang" linkLabel="Semua prestasi" tone="dark" />
          <div className="mt-6">
            <AchievementList items={achievements} tone="dark" />
          </div>
        </div>
      </section>

      <section className="shell mt-20" aria-labelledby="sertifikat-beranda">
        <SectionHeader index="03" title="Sertifikat" href="/sertifikat" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificates.map((certificate) => (
            <CertificateCard key={certificate.title} certificate={certificate} />
          ))}
        </div>
      </section>

      <section className="shell mt-20" aria-labelledby="keahlian-beranda">
        <SectionHeader index="04" title="Keahlian" href="/keahlian" />
        <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.name} className="flex flex-col gap-4 bg-surface p-6">
              <h3 className="text-xl font-semibold tracking-tight">{category.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
              <p className="label mt-auto text-text-muted">
                Bukti:{" "}
                {category.proof.map((slug, i) => (
                  <span key={slug}>
                    {i > 0 ? " · " : null}
                    <Link href={`/proyek/${slug}`} className="hover:text-accent">
                      {projects.find((p) => p.slug === slug)?.title ?? slug}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-20 grid gap-10 md:grid-cols-[1fr_1.2fr]" aria-labelledby="tentang-beranda">
        <div>
          <SectionHeader index="05" title="Tentang" />
          <Meta>PPLG SMKN 9 Semarang · {site.schoolPeriod}</Meta>
          <div className="mt-6">
            <ArrowLink href="/tentang">Baca selengkapnya</ArrowLink>
          </div>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-text-secondary">
          <p>
            Saya siswa PPLG {site.school}. Sebagian besar yang saya pelajari datang dari proyek nyata: aplikasi
            kasir dengan perangkat RFID, penerjemah bahasa isyarat berbasis kamera, dan sistem monitoring suhu
            ruangan untuk lomba nasional.
          </p>
          <p>
            Cara kerja saya sederhana: pahami masalahnya, bangun versi terkecil yang benar-benar dipakai, lalu
            rapikan sambil menuliskan keputusan yang sulit dijelaskan ulang.
          </p>
        </div>
      </section>

      <section className="shell mt-20" aria-labelledby="kontak-beranda">
        <SectionHeader index="06" title="Kontak" href="/kontak" />
        <div className="mt-8 grid gap-8 rounded-sm border border-border bg-surface-warm p-8 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <p className="label text-text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block break-words text-[clamp(1.5rem,3.6vw,2.5rem)] font-semibold tracking-tight hover:text-accent"
            >
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={site.whatsappUrl}>WhatsApp {site.whatsappDisplay}</Button>
              <Button href="/kontak" variant="light">
                Semua kanal
              </Button>
            </div>
          </div>
          <ul className="space-y-3">
            {site.socials.map((social) => (
              <li key={social.label} className="flex items-baseline justify-between gap-4 border-b border-border pb-2">
                <span className="label text-text-muted">{social.label}</span>
                <a
                  href={social.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-sm hover:text-accent"
                >
                  {social.handle} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
