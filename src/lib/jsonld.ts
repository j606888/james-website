import { CONTACT, SERVICES } from "@/content/site";
import type { Work } from "@/content/works";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

// Structured data for search engines. Every value comes from the content files; nothing is added here.

export const PERSON_ID = `${SITE_URL}/#person`;
const SERVICE_ID = `${SITE_URL}/#service`;
const EMAIL = `mailto:${CONTACT.email}`;
const TAINAN = { "@type": "PostalAddress", addressLocality: "台南市", addressCountry: "TW" } as const;

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    url: SITE_URL,
    email: EMAIL,
    jobTitle: "接案工程師",
    address: TAINAN,
    sameAs: [CONTACT.instagram.url],
  };
}

export function professionalServiceJsonLd() {
  return {
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    email: EMAIL,
    founder: { "@id": PERSON_ID },
    address: TAINAN,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "服務",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body },
      })),
    },
  };
}

export function workJsonLd(work: Work) {
  const url = absoluteUrl(`/work/${work.slug}`);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: work.title,
    description: work.one,
    url,
    genre: work.tag,
    creator: { "@id": PERSON_ID, "@type": "Person", name: SITE_NAME },
    ...(work.images.hero ? { image: absoluteUrl(work.images.hero) } : {}),
  };
}

/** JSON for a <script> body: `<` is escaped so no string can close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
