import type { Condition } from "@/lib/conditions";

export function MedicalConditionSchema({ condition }: { condition: Condition }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name: condition.title,
    description: condition.overview,
    signOrSymptom: condition.symptoms.map((s) => ({
      "@type": "MedicalSignOrSymptom",
      name: s,
    })),
    possibleTreatment: {
      "@type": "MedicalTherapy",
      description: condition.treatment,
    },
    medicalSpecialty: {
      "@type": "MedicalSpecialty",
      name: "Neuro-Ophthalmology",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
