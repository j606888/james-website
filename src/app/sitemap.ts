import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";

// No lastModified: there is no trustworthy per-page modification date to report.
export default function sitemap(): MetadataRoute.Sitemap {
  const byOrder = [...projects].sort((a, b) => a.order - b.order);
  return ["/", "/projects", "/about", ...byOrder.map((p) => `/projects/${p.slug}`)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
