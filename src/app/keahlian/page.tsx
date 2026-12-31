import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb, Chip, SectionHeader } from "@/components/ui";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { pageMeta } from "@/lib/seo";
import { breadcrumbLd, personLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Keahlian — React, Next.js, Laravel, IoT",
  description:
    "Kategori keahlian Ghani Fadhil Altaf: Frontend (React 19, Next.js, TypeScript, Tailwind CSS), Backend (Laravel 11, Filament, Node.js), Database, IoT, AI, dan Tools.",
  path: "/keahlian",
});

export default function SkillsPage() {
  return (
    <div className="shell pb-20 pt-10">
      <JsonLd
        data={[
          personLd,
          breadcrumbLd([
            { label: "Beranda", href: "/" },
            { label: "Keahlian", href: "/keahlian" },
          ]),
        ]}
      />
      <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Keahlian" }]} />
      <header className="mt-8 max-w-3xl">
        <p className="label text-text-muted">{skillCategories.length} kategori</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
          Keahlian yang bisa <em className="font-serif font-normal italic text-accent">ditunjukkan</em> lewat proyek.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-text-secondary">
          Daftar ini sengaja pendek. Setiap kategori menyertakan proyek tempat teknologi itu benar-benar dipakai,
          supaya tidak ada klaim tanpa bukti.
        </p>
      </header>

      <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <section key={category.name} className="bg-surface p-6 md:p-8" aria-labelledby={`skill-${index}`}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 id={`skill-${index}`} className="text-2xl font-semibold tracking-tight">
                {category.name}
              </h2>
              <span className="label text-text-muted">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
            <p className="label mt-6 text-text-muted">Dipakai di</p>
            <ul className="mt-2 space-y-2">
              {category.proof.map((slug) => {
                const project = projects.find((item) => item.slug === slug);
                if (!project) return null;
                return (
                  <li key={slug}>
                    <Link href={`/proyek/${slug}`} className="text-sm text-text-secondary hover:text-accent">
                      {project.title} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-16 max-w-2xl">
        <SectionHeader index="01" title="Cara belajar" />
        <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
          <p>
            Teknologi masuk daftar ini setelah dipakai menyelesaikan masalah nyata, bukan setelah menonton tutorial.
            Yang belum cukup sering dipakai sengaja tidak dicantumkan, supaya daftar ini tetap bisa dipertanggungjawabkan.
          </p>
          <p>
            Urutan belajarnya selalu sama: dokumentasi resmi, proyek kecil, lalu memperbaiki proyek itu sampai
            cukup baik untuk ditunjukkan. Sisanya datang dari membaca kode orang lain dan menerima kritik.
          </p>
        </div>
      </section>
    </div>
  );
}
