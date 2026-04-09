import { PRACTICE } from "@/lib/constants";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${PRACTICE.doctor} — Neuro-Ophthalmology`,
    telephone: PRACTICE.phone,
    email: PRACTICE.email,
    url: PRACTICE.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: PRACTICE.address.street,
      addressLocality: PRACTICE.address.city,
      addressRegion: PRACTICE.address.state,
      postalCode: PRACTICE.address.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: PRACTICE.hours
      .filter((h) => h.hours !== "Closed")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: "08:00",
        closes: "17:00",
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
