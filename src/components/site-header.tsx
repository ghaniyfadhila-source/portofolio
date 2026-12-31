"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/profile";

const pages = [
  { href: "/tentang", label: "Tentang" },
  { href: "/proyek", label: "Proyek" },
  { href: "/keahlian", label: "Keahlian" },
  { href: "/sertifikat", label: "Sertifikat" },
  { href: "/kontak", label: "Kontak" },
];

const mobilePages = [
  { href: "/", label: "Beranda", icon: "home" },
  { href: "/proyek", label: "Proyek", icon: "grid" },
  { href: "/tentang", label: "Tentang", icon: "user" },
  { href: "/kontak", label: "Kontak", icon: "mail" },
] as const;

function Icon({ name }: { name: (typeof mobilePages)[number]["icon"] }) {
  const paths = {
    home: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5",
    grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const activeIndex = mobilePages.findIndex((page) => isActive(page.href));

  return (
    <>
      <header className="sticky top-0 z-40 hidden border-b border-border bg-canvas md:block">
        <div className="shell flex h-20 items-center justify-between gap-8">
          <Link href="/" className="group flex flex-col">
            <span className="text-lg font-semibold tracking-tight">{site.name}</span>
            <span className="label text-text-muted group-hover:text-accent">{site.label}</span>
          </Link>
          <nav aria-label="Navigasi utama">
            <ul className="flex items-center gap-8">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isActive(page.href) ? "page" : undefined}
                    className={`label transition-colors hover:text-accent ${
                      isActive(page.href) ? "text-accent" : "text-text-secondary"
                    }`}
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <header className="flex h-14 items-center justify-between border-b border-border bg-canvas px-5 md:hidden">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-base font-semibold tracking-tight">{site.name}</span>
        </Link>
        <span className="label text-text-muted">PPLG · SMKN 9</span>
      </header>

      <nav
        aria-label="Navigasi utama seluler"
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] md:hidden"
      >
        <ul className="relative flex h-[72px] w-[350px] max-w-full items-stretch justify-around rounded-3xl bg-ink">
          {activeIndex >= 0 ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/4 text-on-ink transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            >
              <span className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-accent ring-4 ring-canvas">
                <Icon name={mobilePages[activeIndex].icon} />
              </span>
            </span>
          ) : null}
          {mobilePages.map((page) => {
            const active = isActive(page.href);
            return (
              <li key={page.href} className="flex-1">
                <Link
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-full flex-col items-center justify-center gap-1 rounded-3xl ${
                    active ? "text-on-ink" : "text-on-ink-muted"
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center ${active ? "invisible" : ""}`}>
                    <Icon name={page.icon} />
                  </span>
                  <span className="label text-[10px]">{page.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
