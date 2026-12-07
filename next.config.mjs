import { OLD_PROJECT_SLUGS } from "./src/content/redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old site's pages, so links and search results keep working.
  async redirects() {
    return [
      ...Object.entries(OLD_PROJECT_SLUGS).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: to ? `/work/${to}` : "/#work",
        permanent: true,
      })),
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/projects/:slug", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      // Works taken off the site.
      { source: "/work/dance-studio-websites", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
