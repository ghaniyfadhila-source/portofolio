import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CertificateCard } from "@/components/records";
import { Breadcrumb } from "@/components/ui";
import { certificates } from "@/data/certificates";
import { pageMeta } from "@/lib/seo";
import { breadcrumbLd, certificatesLd, personLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Sertifikat — JHIC 2026 & Studentpreneur 2026",
  description:
    "Dua sertifikat Ghaniy Fadhil Altaf: Jagoan Hosting Innovation Competition (JHIC) 2026 dan Smart Room pada Studentpreneur 2026. Berkas PDF dapat dibuka.",
  path: "/sertifikat",
});

export default function CertificatesPage() {
  return (
    <div className="shell pb-20 pt-10">
      <JsonLd
        data={[
          personLd,
          certificatesLd,
          breadcrumbLd([
            { label: "Beranda", href: "/" },
            { label: "Sertifikat", href: "/sertifikat" },
          ]),
        ]}
      />
      <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Sertifikat" }]} />
      <header className="mt-8 max-w-3xl">
        <p className="label text-text-muted">{certificates.length} dokumen</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
          Bukti tertulis dari <em className="font-serif font-normal italic text-accent">lomba</em> yang diikuti.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-text-secondary">
          Setiap sertifikat di sini bisa dibuka sebagai PDF. Prestasi YCWC 2026 tercatat di halaman Tentang; fotonya
          ditambahkan setelah dokumen tersedia.
        </p>
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-2" aria-label="Daftar sertifikat">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.title} certificate={certificate} />
        ))}
      </section>
    </div>
  );
}
