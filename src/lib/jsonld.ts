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

/** NT$ amounts in a price line: "NT$2 萬起" → [20000]; "時薪 NT$1,200–2,000" → [1200, 2000]. */
function amounts(price: string): number[] {
  const m = price.match(/NT\$\s*([\d,]+)(?:\s*萬)?(?:\s*[–-]\s*([\d,]+))?/);
  if (!m) return [];
  const unit = /萬/.test(price) ? 10000 : 1;
  return [m[1], m[2]].filter(Boolean).map((n) => Number(n.replace(/,/g, "")) * unit);
}

function priceSpecification(service: Service) {
  if (service.price === null) return undefined;
  const [min, max] = amounts(service.price);
  if (!min) throw new Error(`Can't read a price from "${service.price}" (${service.id})`);
  if (/時薪/.test(service.price)) {
    return { "@type": "UnitPriceSpecification", minPrice: min, maxPrice: max, priceCurrency: "TWD", unitCode: "HUR" };
  }
  return { "@type": "PriceSpecification", minPrice: min, ...(max ? { maxPrice: max } : {}), priceCurrency: "TWD" };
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
    priceRange: "NT$20,000+",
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
