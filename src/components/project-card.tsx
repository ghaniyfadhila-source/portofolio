import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const href = `/proyek/${project.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border bg-surface">
      <Link href={href} className="block overflow-hidden border-b border-border">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1280}
          height={800}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/11] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="label text-text-muted">{number}</span>
          <span className="label text-text-secondary">
            {project.context} · {project.role}
          </span>
        </div>
        <h3 className="text-2xl font-semibold tracking-tight">
          <Link href={href} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="max-w-prose text-sm leading-relaxed text-text-secondary">{project.summary}</p>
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
