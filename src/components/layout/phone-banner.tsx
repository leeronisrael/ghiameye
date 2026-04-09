import { Phone } from "lucide-react";
import { PRACTICE } from "@/lib/constants";

export function PhoneBanner() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-primary text-primary-foreground">
      <a
        href={PRACTICE.phoneHref}
        className="flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold"
        aria-label={`Call our office at ${PRACTICE.phone}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call Now: {PRACTICE.phone}
      </a>
    </div>
  );
}
