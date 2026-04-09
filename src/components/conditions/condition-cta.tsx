import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE } from "@/lib/constants";

export function ConditionCta({ conditionTitle }: { conditionTitle: string }) {
  return (
    <div className="rounded-lg border bg-muted/30 p-6">
      <h2 className="text-2xl font-bold">
        Concerned About {conditionTitle}?
      </h2>
      <p className="mt-2 text-muted-foreground">
        If you or someone you know is experiencing symptoms, early evaluation by
        a neuro-ophthalmologist can make a significant difference in outcomes.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <ButtonLink
          href={PRACTICE.phoneHref}
          size="lg"
          aria-label={`Call our office at ${PRACTICE.phone}`}
        >
          <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
          Call {PRACTICE.phone}
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline" size="lg">
          Request an Appointment
        </ButtonLink>
      </div>
    </div>
  );
}
