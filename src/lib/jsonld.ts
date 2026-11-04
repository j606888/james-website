import { SERVICES, type Service } from "@/content/home";
import { PROJECT_TYPE_LABELS, type Project } from "@/data/projects";
import { CONTACT } from "@/features/Navbar/links";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

// Structured data for search engines. Every value comes from the content/data files; nothing is added here.

export const PERSON_ID = `${SITE_URL}/#person`;
const SERVICE_ID = `${SITE_URL}/#service`;
const EMAIL = `mailto:${CONTACT.email}`;
const TAINAN = { "@type": "PostalAddress", addressLocality: "台南市", addressCountry: "TW" } as const;

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "李彥增",
    alternateName: "丁丁",
    url: SITE_URL,
    email: EMAIL,
    jobTitle: "全端工程師",
    address: TAINAN,
    sameAs: [CONTACT.instagram.url],
  };
}

/**
 * NT$ amounts in a price line: "NT$2 萬起" → [20000]; "時薪 NT$1,200–2,000" → [1200, 2000];
 * "NT$1.5 萬起" → [15000]. 萬 applies to the number it follows; in a range like "NT$1–2 萬"
 * the lower number shares it, but not in "NT$5,000–10 萬" (5,000 is already larger than 10).
 */
function amounts(price: string): number[] {
  const num = String.raw`([\d,]+(?:\.\d+)?)(\s*萬)?`;
  const m = price.match(new RegExp(String.raw`NT\$\s*${num}(?:\s*[–-]\s*${num})?`));
  if (!m) return [];
  const value = (n: string) => Number(n.replace(/,/g, ""));
  const [, lo, loWan, hi, hiWan] = m;
  if (hi === undefined) return [value(lo) * (loWan ? 10000 : 1)];
  const loUnit = loWan || (hiWan && value(lo) <= value(hi)) ? 10000 : 1;
  return [value(lo) * loUnit, value(hi) * (hiWan ? 10000 : 1)];
}

function priceSpecification(service: Service) {
  if (service.price === null) return undefined;
  const [min, max] = amounts(service.price);
  if (!min) throw new Error(`Can't read a price from "${service.price}" (${service.id})`);
  const range = { minPrice: min, ...(max ? { maxPrice: max } : {}), priceCurrency: "TWD" };
  if (/時薪/.test(service.price)) return { "@type": "UnitPriceSpecification", ...range, unitCode: "HUR" };
  return { "@type": "PriceSpecification", ...range };
}

/** "NT$20,000+", from the development service's starting price. */
function priceRange(services: Service[]): string {
  const dev = services.find((s) => s.id === "dev");
  const [min] = dev?.price ? amounts(dev.price) : [];
  if (!min) throw new Error("Can't derive priceRange: the dev service has no readable price");
  return `NT$${min.toLocaleString("en-US")}+`;
}

export function professionalServiceJsonLd(services: Service[] = SERVICES) {
  return {
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: "丁丁接案｜李彥增",
    url: SITE_URL,
    email: EMAIL,
    founder: { "@id": PERSON_ID },
    address: TAINAN,
    areaServed: { "@type": "City", name: "台南市" },
    priceRange: priceRange(services),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "服務",
      itemListElement: services.map((service) => {
        const spec = priceSpecification(service);
        return {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.body },
          ...(spec ? { priceSpecification: spec } : {}),
        };
      }),
    },
  };
}

export function projectJsonLd(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: project.title,
    headline: project.subtitle,
    description: project.summary,
    url,
    creator: { "@id": PERSON_ID, "@type": "Person", name: "李彥增" },
    genre: project.types.map((t) => PROJECT_TYPE_LABELS[t]),
    keywords: project.tech.join(", "),
    ...(project.year && /^\d{4}$/.test(project.year) ? { dateCreated: project.year } : {}),
    ...(project.images[0] ? { image: absoluteUrl(project.images[0].src) } : {}),
    ...(project.client?.public
      ? {
          sourceOrganization: {
            "@type": "Organization",
            name: project.client.name,
            ...(project.client.url ? { url: project.client.url } : {}),
          },
        }
      : {}),
  };
}

/** JSON for a <script> body: `<` is escaped so no string can close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
