import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeader({
  index,
  title,
  href,
  linkLabel = "Lihat semua",
  tone = "light",
}: {
  index: string;
  title: string;
  href?: string;
  linkLabel?: string;
  tone?: "light" | "dark";
}) {
  const muted = tone === "dark" ? "text-on-ink-muted" : "text-text-muted";
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${
        tone === "dark" ? "border-border-dark" : "border-border"
      }`}
    >
      <div className="flex items-baseline gap-4">
        <span className={`label ${muted}`}>{index}</span>
        <h2 className="display text-3xl sm:text-4xl">{title}</h2>
      </div>
      {href ? <ArrowLink href={href} tone={tone}>{linkLabel}</ArrowLink> : null}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`label group inline-flex items-center gap-2 ${
        tone === "dark" ? "text-on-ink" : "text-text"
      } hover:text-accent ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light";
  className?: string;
}) {
  const styles =
    variant === "dark"
      ? "bg-ink text-on-ink hover:bg-ink-soft border border-ink"
      : "bg-transparent text-text border border-border hover:border-ink";
  return (
    <Link
      href={href}
      className={`label inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 transition-colors ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Chip({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`label inline-flex items-center rounded-full border px-3 py-1 ${
        tone === "dark" ? "border-border-dark text-on-ink-muted" : "border-border text-text-secondary"
      }`}
    >
      {children}
    </span>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label text-text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-accent">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-text">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Meta({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <p className={`label ${tone === "dark" ? "text-on-ink-muted" : "text-text-muted"}`}>{children}</p>;
}
