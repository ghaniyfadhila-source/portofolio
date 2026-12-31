import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumb, Button, Meta } from "@/components/ui";
import { site } from "@/data/profile";
import { pageMeta } from "@/lib/seo";
import { breadcrumbLd, personLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Kontak — Email, WhatsApp, dan sosial",
  description:
    "Hubungi Ghaniy Fadhil Altaf lewat email ghaniyfadhila@gmail.com, WhatsApp +62 831-0355-2129, GitHub, LinkedIn, atau Instagram. Lokasi Semarang.",
  path: "/kontak",
});

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Cara tercepat untuk penjelasan panjang." },
  {
    label: "WhatsApp",
    value: site.whatsappDisplay,
    href: site.whatsappUrl,
    note: "Untuk percakapan singkat dan konfirmasi.",
  },
  ...site.socials.map((social) => ({
    label: social.label,
    value: social.handle,
    href: social.href,
    note: "",
  })),
];

export default function ContactPage() {
  return (
    <div className="shell pb-20 pt-10">
      <JsonLd
        data={[
          personLd,
          breadcrumbLd([
            { label: "Beranda", href: "/" },
            { label: "Kontak", href: "/kontak" },
          ]),
        ]}
      />
      <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]} />
      <header className="mt-8 max-w-3xl">
        <p className="label text-text-muted">{site.locationFull}</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6.5vw,5rem)]">
          Mari bicara soal <em className="font-serif font-normal italic text-accent">proyek</em> yang ingin dibangun.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-text-secondary">
          Tidak ada formulir di halaman ini. Pilih kanal yang paling nyaman; email dan WhatsApp adalah yang paling
          sering saya periksa.
        </p>
      </header>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <ul className="divide-y divide-border border-y border-border">
          {channels.map((channel) => (
            <li key={channel.label} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <Meta>{channel.label}</Meta>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={channel.href.startsWith("mailto:") ? undefined : "me noopener noreferrer"}
                    className="mt-2 block break-words text-xl font-semibold tracking-tight hover:text-accent sm:text-2xl"
                  >
                    {channel.value}
                  </a>
                </div>
                <span aria-hidden="true" className="label text-text-muted">
                  ↗
                </span>
              </div>
              {channel.note ? <p className="mt-2 text-sm text-text-secondary">{channel.note}</p> : null}
            </li>
          ))}
        </ul>

        <aside className="rounded-sm border border-border bg-surface-warm p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Yang bisa saya bantu</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-text-secondary">
            <li>Aplikasi web dengan React, Next.js, atau Laravel.</li>
            <li>Perangkat IoT: sensor, RFID, dan penghubung ke server.</li>
            <li>Perbaikan antarmuka: aksesibilitas, performa, dan tata letak.</li>
            <li>Tanya jawab soal proyek yang ada di portofolio ini.</li>
          </ul>
          <div className="mt-8 space-y-3">
            <Button href={site.whatsappUrl} className="w-full">
              Chat WhatsApp
            </Button>
            <Button href={`mailto:${site.email}`} variant="light" className="w-full">
              Kirim email
            </Button>
          </div>
          <p className="label mt-6 text-text-muted">{site.name} · {site.role}</p>
        </aside>
      </div>
    </div>
  );
}
