import Image from "next/image";
import type { Achievement } from "@/data/achievements";
import type { Certificate } from "@/data/certificates";
import Link from "next/link";

export function AchievementList({ items, tone = "light" }: { items: Achievement[]; tone?: "light" | "dark" }) {
  return (
    <ol className={`divide-y ${tone === "dark" ? "divide-border-dark" : "divide-border"}`}>
      {items.map((item, i) => (
        <li key={item.title} className="grid gap-3 py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6">
          <span className={`label ${tone === "dark" ? "text-on-ink-muted" : "text-text-muted"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
            <p className={`mt-2 text-sm ${tone === "dark" ? "text-on-ink-muted" : "text-text-secondary"}`}>
              {item.result}
              {item.work ? (
                <>
                  {" · "}
                  <Link href={item.work.href} className="underline decoration-accent underline-offset-4 hover:text-accent">
                    {item.work.label}
                  </Link>
                </>
              ) : null}
            </p>
            <p className={`label mt-3 ${tone === "dark" ? "text-on-ink-muted" : "text-text-muted"}`}>
              {item.organizer}
            </p>
          </div>
          <span className={`label sm:text-right ${tone === "dark" ? "text-on-ink-muted" : "text-text-muted"}`}>
            {item.date}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-border bg-surface">
      <Image
        src={certificate.thumbnail}
        alt={certificate.thumbnailAlt}
        width={960}
        height={640}
        sizes="(min-width: 768px) 45vw, 100vw"
        className="aspect-[3/2] w-full border-b border-border object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="label text-text-muted">{certificate.date}</p>
        <h3 className="text-xl font-semibold tracking-tight">{certificate.title}</h3>
        <p className="text-sm text-text-secondary">{certificate.issuer}</p>
        {certificate.number ? <p className="label text-text-muted">No. {certificate.number}</p> : null}
        <a
          href={certificate.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="label mt-auto inline-flex min-h-11 items-center gap-2 pt-2 hover:text-accent"
        >
          Buka PDF <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
