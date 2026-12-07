import type { MetadataRoute } from "next";
import { WORKS } from "@/content/works";
import { absoluteUrl } from "@/lib/seo";

// No lastModified: there is no trustworthy per-page modification date to report.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/shark", ...WORKS.map((w) => `/work/${w.slug}`)].map((path) => ({ url: absoluteUrl(path) }));
}
