import type { Metadata } from "next";
import { site, tagline } from "@/data/profile";

export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} — ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "id_ID",
      type,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.label}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${site.name}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export const latestTitle = tagline;
