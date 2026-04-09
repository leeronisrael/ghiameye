import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE } from "@/lib/constants";

export function CtaBanner({
  heading = "Ready to Schedule an Appointment?",
  description = "We're here to help with your vision and neurological eye care needs.",
}: {
  heading?: string;
  description?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">{heading}</h2>
        <p className="mx-auto mt-3 max-w-xl opacity-90">{description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink
            href={PRACTICE.phoneHref}
            size="lg"
            variant="secondary"
            aria-label={`Call our office at ${PRACTICE.phone}`}
          >
            <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
            Call {PRACTICE.phone}
          </ButtonLink>
          <ButtonLink
            href="/contact"
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
          >
            Contact Us Online
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
