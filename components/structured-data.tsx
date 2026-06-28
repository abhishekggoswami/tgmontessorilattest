import Script from "next/script";

/**
 * Structured Data (JSON-LD) — the penalty-safe, Google-recommended way to
 * communicate keyword-rich context about the business to search engines.
 *
 * This does NOT stuff keywords into visible text. Instead it provides machine
 * readable metadata that powers rich results (knowledge panel, sitelinks,
 * business info) and strengthens topical relevance for ranking.
 *
 * Reference: https://developers.google.com/search/docs/appearance/structured-data
 */

const SITE_URL = "https://tgmontessori.com";

export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "TG Montessori",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "TG Montessori designs and supplies premium, handcrafted Montessori educational toys, sensorial materials, and playschool equipment for early childhood development.",
    slogan: "Handcrafted for curious minds",
    knowsAbout: [
      "Montessori education",
      "Educational toys",
      "Sensorial materials",
      "Playschool equipment",
      "Early childhood development",
      "Wooden learning materials",
      "Montessori method",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8593-940777",
      contactType: "customer service",
      email: "tgmontindia@gmail.com",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebsiteSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "TG Montessori",
    description:
      "Premium Montessori educational toys and playschool equipment for curious minds.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Script
      id="website-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "TG Montessori",
    image: `${SITE_URL}/og-image.png`,
    url: SITE_URL,
    telephone: "+91-8593-940777",
    email: "tgmontindia@gmail.com",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    description:
      "Shop for authentic Montessori educational toys, wooden learning materials, and playschool equipment in India.",
  };

  return (
    <Script
      id="localbusiness-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
