// schema.org description of the business for search engines (Google knowledge panel,
// local results). Only facts already published on the site: no street address, hours or ratings.
// Contact details are passed in so this stays a pure function with no module dependencies.
type PublishedContact = Readonly<{ email: string; phoneHref: string; instagramHref: string }>;

export function buildOrganizationJsonLd(siteUrl: URL, contact: PublishedContact) {
  const url = siteUrl.toString();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#organization`,
    name: "Space Panamá",
    alternateName: "Space Eventos",
    description: "Agencia creativa de marketing digital y organización de eventos en Ciudad de Panamá: estrategia, identidad visual, contenido, desarrollo web y eventos.",
    url,
    logo: new URL("/assets/space/logo.png", siteUrl).toString(),
    image: new URL("/assets/space/social-card.jpg", siteUrl).toString(),
    email: contact.email,
    telephone: contact.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: "Ciudad de Panamá", addressCountry: "PA" },
    areaServed: { "@type": "Country", name: "Panamá" },
    knowsLanguage: "es",
    sameAs: [contact.instagramHref],
  } as const;
}
