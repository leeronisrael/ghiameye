import { PRACTICE } from "@/lib/constants";

export function PhysicianSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: PRACTICE.doctor,
    medicalSpecialty: ["Ophthalmology", "Neuro-Ophthalmology"],
    description:
      "Board-certified ophthalmologist and fellowship-trained neuro-ophthalmologist specializing in adult strabismus surgery.",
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
    hospitalAffiliation: {
      "@type": "Hospital",
      name: "Cedars-Sinai Medical Center",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Los Angeles",
        addressRegion: "CA",
      },
    },
    memberOf: [
      {
        "@type": "MedicalOrganization",
        name: "North American Neuro-Ophthalmology Society",
      },
      {
        "@type": "MedicalOrganization",
        name: "American Academy of Ophthalmology",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
