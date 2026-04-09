import { ShieldCheck, GraduationCap, Hospital, Eye } from "lucide-react";

const signals = [
  {
    icon: ShieldCheck,
    label: "Board-Certified Ophthalmologist",
  },
  {
    icon: GraduationCap,
    label: "Fellowship-Trained Neuro-Ophthalmologist",
  },
  {
    icon: Hospital,
    label: "Cedars-Sinai Medical Center",
  },
  {
    icon: Eye,
    label: "Adult Strabismus Surgeon",
  },
];

export function TrustSignals() {
  return (
    <section className="border-y border-primary/10 bg-primary/5" aria-label="Credentials">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {signals.map((signal) => (
            <li
              key={signal.label}
              className="flex items-center gap-3 text-sm font-medium text-foreground"
            >
              <signal.icon
                className="h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {signal.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
