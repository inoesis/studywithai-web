import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const PUBLIC_PAGES = ["", "/pricing", "/about", "/blog", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PUBLIC_PAGES.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...getPosts().map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.date,
    })),
  ];
}
