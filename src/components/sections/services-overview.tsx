import Link from "next/link";
import { Brain, Eye, Stethoscope, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Neuro-Ophthalmology",
    description:
      "Diagnosis and management of complex conditions affecting the optic nerves, visual pathways, and eye movements — including optic neuritis, IIH, and cranial nerve palsies.",
    href: "/conditions/optic-neuritis",
  },
  {
    icon: Eye,
    title: "Strabismus Surgery",
    description:
      "Expert adult strabismus surgery to correct eye misalignment, restore binocular vision and depth perception, and improve cosmetic appearance. Outpatient procedure with rapid recovery.",
    href: "/conditions/strabismus",
  },
  {
    icon: Stethoscope,
    title: "Comprehensive Ophthalmology",
    description:
      "Full-spectrum eye care including routine examinations, cataracts, glaucoma, diabetic eye disease, corneal disorders, and retinal conditions.",
    href: "/about",
  },
];

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="services-heading">
      <h2 id="services-heading" className="text-center text-3xl font-bold">
        Areas of Expertise
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
        Dr. Ghiam combines subspecialty training in neuro-ophthalmology with
        surgical expertise in adult strabismus to provide comprehensive care for
        complex visual conditions.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="flex flex-col rounded-lg border p-6">
            <service.icon
              className="mb-3 h-8 w-8 text-primary"
              aria-hidden="true"
            />
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 flex-1 text-base text-muted-foreground">
              {service.description}
            </p>
            <Link
              href={service.href}
              className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Learn more
              <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
