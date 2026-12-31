import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";
import { skillCategories } from "@/data/skills";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.name}

> ${site.label}. ${site.role}. Berbasis di ${site.location}, Jawa Tengah, Indonesia.

## Fakta kanonik
- Nama: ${site.name}
- Peran: ${site.label}
- Sekolah: ${site.school}, jurusan ${site.major} (${site.schoolPeriod})
- Lokasi: ${site.locationFull}
- Email: ${site.email}
- WhatsApp: ${site.whatsappDisplay}
- Situs: ${site.url}

## Halaman kunci
- [Beranda](${site.url}/): ringkasan profil, proyek, prestasi, sertifikat, keahlian, kontak
- [Tentang](${site.url}/tentang): latar belakang dan prestasi
- [Proyek](${site.url}/proyek): daftar enam proyek
- [Keahlian](${site.url}/keahlian): kategori keahlian dan bukti proyek
- [Sertifikat](${site.url}/sertifikat): dua sertifikat dengan berkas PDF
- [Kontak](${site.url}/kontak): email, WhatsApp, GitHub, LinkedIn, Instagram

## Proyek
${projects.map((project) => `- [${project.title}](${site.url}/proyek/${project.slug}): ${project.summary}`).join("\n")}

## Prestasi
${achievements.map((item) => `- ${item.title} — ${item.result} (${item.organizer}, ${item.date})`).join("\n")}

## Sertifikat
${certificates.map((item) => `- ${item.title} — ${item.issuer} (${item.date})`).join("\n")}

## Keahlian
${skillCategories.map((category) => `- ${category.name}: ${category.items.join(", ")}`).join("\n")}

## Tautan sosial
${site.socials.map((social) => `- [${social.label}](${social.href})`).join("\n")}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
