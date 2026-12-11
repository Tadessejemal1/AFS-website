import { SITE_EMAIL, SITE_PHONE_TEL } from "./site-contact";

/**
 * Canonical origin used in meta tags and structured data. Kept constant on
 * server and client (no window.origin) so the rendered <head> never mismatches.
 * Set VITE_SITE_URL when the site moves to its own domain.
 */
export const SITE_ORIGIN = (
  import.meta.env.VITE_SITE_URL || "https://afs-fleet-ethiopia.netlify.app"
).replace(/\/$/, "");

const SITE_NAME = "AFS International";

type PageSeo = {
  /** Route path, e.g. "/services". */
  path: string;
  title: string;
  description: string;
  /** Breadcrumb label; omit on the home page. */
  crumb?: string;
  image?: string;
};

/** Per-page <head>: title, description, canonical URL, social cards and breadcrumb schema. */
export function pageHead({ path, title, description, crumb, image = "/og-cover.jpg" }: PageSeo) {
  const url = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`;

  const scripts = crumb
    ? [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
              { "@type": "ListItem", position: 2, name: crumb, item: url },
            ],
          }),
        },
      ]
    : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

/** Business profile for Google (Knowledge Panel, Maps, rich results). */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE_ORIGIN}/#business`,
  name: `${SITE_NAME} — Automotive Fleet Services PLC`,
  alternateName: "AFS",
  url: `${SITE_ORIGIN}/`,
  image: `${SITE_ORIGIN}/og-cover.jpg`,
  telephone: SITE_PHONE_TEL,
  email: SITE_EMAIL,
  foundingDate: "1999",
  description:
    "Fleet management, preventive maintenance, repair, diagnostics, body & paint and EV service for government, UN, NGO, diplomatic and private-sector fleets in Ethiopia.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gotera, Nefas Silk Lafto Sub-city",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  areaServed: { "@type": "Country", name: "Ethiopia" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
};
