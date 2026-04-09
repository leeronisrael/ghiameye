import Image from "next/image";
import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-primary/10 bg-gradient-to-b from-primary/5 to-background">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Ophthalmology &middot; Neuro-Ophthalmology &middot; Strabismus
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Expert Neuro-Ophthalmic Care in Encino, CA
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {PRACTICE.doctor} is a fellowship-trained neuro-ophthalmologist and
            strabismus surgeon on staff at Cedars-Sinai Medical Center. He
            provides comprehensive evaluation and treatment for complex visual
            and neurological conditions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={PRACTICE.phoneHref}
              size="lg"
              aria-label={`Call our office at ${PRACTICE.phone}`}
            >
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              {PRACTICE.phone}
            </ButtonLink>
            <ButtonLink href="/new-patients" variant="outline" size="lg">
              New Patients
            </ButtonLink>
            <ButtonLink href="/for-physicians" variant="ghost" size="lg">
              Refer a Patient
            </ButtonLink>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/images/doctor/dr-ghiam.jpeg"
            alt="Dr. Benjamin Kambiz Ghiam, neuro-ophthalmologist"
            width={500}
            height={600}
            className="max-h-80 w-auto rounded-2xl object-cover shadow-lg md:max-h-none"
            priority
          />
        </div>
      </div>
    </section>
  );
}
