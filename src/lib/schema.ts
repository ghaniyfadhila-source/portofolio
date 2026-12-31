import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";
import { skillCategories } from "@/data/skills";

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.photo}`,
  jobTitle: site.label,
  description: "Siswa PPLG SMKN 9 Semarang, full-stack web developer dan IoT.",
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  affiliation: { "@type": "School", name: site.school },
  alumniOf: { "@type": "School", name: site.school },
  sameAs: site.socials.map((social) => social.href),
  knowsAbout: skillCategories.flatMap((category) => category.items),
  hasCredential: certificates.map((certificate) => ({
    "@type": "EducationalOccupationalCredential",
    name: certificate.title,
    recognizedBy: { "@type": "Organization", name: certificate.issuer },
  })),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${site.name} — Portofolio`,
  url: site.url,
  inLanguage: "id-ID",
  author: { "@type": "Person", name: site.name, url: site.url },
};

export function projectLd(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: `${site.url}/proyek/${project.slug}`,
    image: `${site.url}${project.image.src}`,
    inLanguage: "id-ID",
    author: { "@type": "Person", name: site.name, url: site.url },
    programmingLanguage: [...project.stack],
    ...(project.links.length ? { sameAs: project.links.map((link) => link.href) } : {}),
  };
}

export function breadcrumbLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${site.url}${item.href}`,
    })),
  };
}

export const achievementsLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Prestasi",
  itemListElement: achievements.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `${item.title} — ${item.result}`,
  })),
};

export const projectsLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Proyek",
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: project.title,
    url: `${site.url}/proyek/${project.slug}`,
  })),
};

export const certificatesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sertifikat",
  itemListElement: certificates.map((certificate, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: certificate.title,
  })),
};
