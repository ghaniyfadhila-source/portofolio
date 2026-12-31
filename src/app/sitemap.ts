import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/tentang", priority: 0.8 },
    { path: "/proyek", priority: 0.9 },
    { path: "/keahlian", priority: 0.7 },
    { path: "/sertifikat", priority: 0.6 },
    { path: "/kontak", priority: 0.6 },
  ];

  return [
    ...pages.map((page) => ({
      url: `${site.url}${page.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/proyek/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
