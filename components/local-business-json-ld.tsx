const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "[Company name]",
  description:
    "Premium multi-step lead form demo with native ClickFunnels opt-in integration.",
  url: "https://example.com",
  email: "[contact@example.com]",
  telephone: "[+49-000-000000]",
  address: {
    "@type": "PostalAddress",
    streetAddress: "[Street and number]",
    postalCode: "[Postal code]",
    addressLocality: "[City]",
    addressCountry: "DE",
  },
  areaServed: "DE",
};

export function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
    />
  );
}
