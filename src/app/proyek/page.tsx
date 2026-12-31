import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb, Button, Chip, SectionHeader } from "@/components/ui";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";
import { pageMeta } from "@/lib/seo";
import { breadcrumbLd, personLd, projectsLd, websiteLd } from "@/lib/schema";
import { ProjectCard } from "@/components/project-card";

export const metadata: Metadata = pageMeta({
  title: "Proyek — Enam aplikasi web dan IoT",
  description:
    "Enam proyek Ghaniy Fadhil Altaf: Skill Manager, Kasir Cashless Skanilan, IsyaratKita, Klinik Dr. Alini, Semarang Bakery, dan SmartRoom. Masing-masing dengan studi kasus.",
  path: "/proyek",
});

export default function ProjectsPage() {
  return (
    <div className="shell pb-20 pt-10">
      <JsonLd data={[personLd, websiteLd, projectsLd, breadcrumbLd([{ label: "Beranda", href: "/" }, { label: "Proyek", href: "/proyek" }])]} />
      <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Proyek" }]} />
      <header className="mt-8 max-w-3xl">
        <p className="label text-text-muted">{projects.length} proyek · 2025–2026</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
          Proyek yang dikerjakan <em className="font-serif font-normal italic text-accent">sendiri</em> dan bersama tim.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-text-secondary">
          Setiap proyek punya halaman studi kasus: masalah, keputusan, tantangan, dan status akhir. Tautan keluar
          dibatasi pada demo atau sumber yang benar-benar bisa dibuka.
        </p>
      </header>

      <section className="mt-12 grid gap-6 lg:grid-cols-2" aria-label="Daftar proyek">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} variant={index === 0 ? "featured" : "card"} />
        ))}
      </section>

      <section className="mt-16 rounded-sm border border-border bg-surface-warm p-8 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Butuh detail teknis atau kolaborasi?</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Kontak langsung lewat email atau WhatsApp. Lokasi {site.location}.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
          <Button href="/kontak">Hubungi saya</Button>
          <Button href="/keahlian" variant="light">
            Lihat keahlian
          </Button>
        </div>
      </section>
    </div>
  );
}
