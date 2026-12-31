import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ArrowLink, Breadcrumb, Chip, SectionHeader } from "@/components/ui";
import { nextProject, projectBySlug, projects } from "@/data/projects";
import { site } from "@/data/profile";
import { pageMeta } from "@/lib/seo";
import { breadcrumbLd, personLd, projectLd } from "@/lib/schema";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.title} — Studi Kasus`,
    description: project.summary,
    path: `/proyek/${project.slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);
  const crumbs = [
    { label: "Beranda", href: "/" },
    { label: "Proyek", href: "/proyek" },
    { label: project.title, href: `/proyek/${project.slug}` },
  ];

  return (
    <article className="pb-20 pt-10">
      <JsonLd
        data={[
          personLd,
          projectLd(project.slug),
          breadcrumbLd(crumbs.slice(0, 2)),
        ]}
      />
      <div className="shell">
        <Breadcrumb items={crumbs} />

        <header className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="label text-text-muted">
              {project.context} · {project.role} · {project.year}
            </p>
            <h1 className="display mt-4 text-[clamp(2.5rem,6.5vw,5rem)]">{project.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">{project.lead}</p>
            <p className="label mt-6 text-text-muted">{project.status}</p>
          </div>
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        </header>

        <figure className="mt-10 overflow-hidden rounded-sm border border-border bg-surface">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
          <figcaption className="label border-t border-border px-5 py-4 text-text-muted">
            {project.image.caption}
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-12 md:grid-cols-[14rem_1fr]">
          <nav aria-label="Daftar isi" className="md:sticky md:top-8 md:self-start">
            <p className="label text-text-muted">Daftar isi</p>
            <ol className="mt-4 space-y-3">
              {project.sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="label flex gap-3 text-text-secondary hover:text-accent">
                    <span className="text-text-muted">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
            <dl className="mt-8 space-y-3 border-t border-border pt-5">
              <div>
                <dt className="label text-text-muted">Konteks</dt>
                <dd className="mt-1 text-sm">{project.context}</dd>
              </div>
              <div>
                <dt className="label text-text-muted">Peran</dt>
                <dd className="mt-1 text-sm">{project.role}</dd>
              </div>
              <div>
                <dt className="label text-text-muted">Tahun</dt>
                <dd className="mt-1 text-sm">{project.year}</dd>
              </div>
            </dl>
          </nav>

          <div className="max-w-2xl">
            {project.sections.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-8 border-t border-border py-8 first:border-t-0 first:pt-0">
                <p className="label text-text-muted">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{section.title}</h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-text-secondary">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="border-t border-border py-8">
              <h2 className="label text-text-muted">Tautan</h2>
              {project.links.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 hover:border-ink hover:text-accent"
                      >
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 max-w-lg text-sm text-text-secondary">
                  Repository bersifat privat karena memuat konfigurasi perangkat dan data pelanggan, jadi tidak ada
                  tautan demo atau sumber untuk proyek ini.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-12 border-t border-border pt-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-text-muted">Proyek berikutnya</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">
              <Link href={`/proyek/${next.slug}`} className="hover:text-accent">
                {next.title} <span aria-hidden="true">→</span>
              </Link>
            </h2>
          </div>
          <ArrowLink href="/proyek">Semua proyek</ArrowLink>
        </div>
        <p className="label mt-8 text-text-muted">
          {site.name} · {site.location}
        </p>
      </div>
    </article>
  );
}
