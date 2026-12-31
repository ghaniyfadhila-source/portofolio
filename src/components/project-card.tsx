import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Chip } from "@/components/ui";

export function ProjectCard({
  project,
  index,
  variant = "card",
}: {
  project: Project;
  index: number;
  variant?: "featured" | "card" | "row";
}) {
  const number = String(index + 1).padStart(2, "0");
  const href = `/proyek/${project.slug}`;

  if (variant === "row") {
    return (
      <article className="group border-t border-border">
        <Link href={href} className="grid gap-4 py-6 sm:grid-cols-[3rem_1fr_1fr_auto] sm:items-center">
          <span className="label text-text-muted">{number}</span>
          <h3 className="text-2xl font-semibold tracking-tight group-hover:text-accent">{project.title}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="label text-text-secondary">
              {project.context} · {project.role}
            </span>
            <span className="label text-text-muted">{project.year}</span>
          </div>
          <span aria-hidden="true" className="label text-text-muted transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </article>
    );
  }

  const featured = variant === "featured";
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-sm border border-border bg-surface ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <Link href={href} className="block overflow-hidden border-b border-border">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1280}
          height={800}
          sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
          className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] ${
            featured ? "aspect-[16/10]" : "aspect-[16/11]"
          }`}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="label text-text-muted">{number}</span>
          <span className="label text-text-secondary">
            {project.context} · {project.role}
          </span>
        </div>
        <h3 className={featured ? "display text-4xl" : "text-2xl font-semibold tracking-tight"}>
          <Link href={href} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="max-w-prose text-sm leading-relaxed text-text-secondary">{project.summary}</p>
        {featured ? (
          <ul className="flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <Link href={href} className="label inline-flex items-center gap-2 hover:text-accent">
            Baca studi kasus <span aria-hidden="true">→</span>
          </Link>
          {project.links.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label text-text-muted hover:text-accent"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}
