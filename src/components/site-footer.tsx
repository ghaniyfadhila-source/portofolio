import Link from "next/link";
import { site } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface-warm">
      <div className="shell flex flex-col gap-10 py-14">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-sm">
            <p className="text-2xl font-semibold tracking-tight">{site.name}</p>
            <p className="label mt-2 text-text-secondary">
              {site.label} · {site.role}
            </p>
            <p className="mt-4 text-sm text-text-secondary">
              {site.locationFull}. Membangun aplikasi web dan perangkat IoT.
            </p>
          </div>
          <nav aria-label="Navigasi footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3">
              {[
                { href: "/", label: "Beranda" },
                { href: "/tentang", label: "Tentang" },
                { href: "/proyek", label: "Proyek" },
                { href: "/keahlian", label: "Keahlian" },
                { href: "/sertifikat", label: "Sertifikat" },
                { href: "/kontak", label: "Kontak" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="label text-text-secondary hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label text-text-muted">Sosial</p>
            <ul className="mt-3 space-y-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    rel="me noopener noreferrer"
                    target="_blank"
                    className="label text-text-secondary hover:text-accent"
                  >
                    {social.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <p className="label text-text-muted">© {new Date().getFullYear()} {site.name}</p>
          <a href={`mailto:${site.email}`} className="label text-text-secondary hover:text-accent">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
