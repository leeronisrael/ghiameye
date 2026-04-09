import type { Metadata } from "next";
import { Phone, Mail, Printer, Clock, FileText, ImageIcon } from "lucide-react";
import { PRACTICE } from "@/lib/constants";
import { ReferralForm } from "@/components/forms/referral-form";

export const metadata: Metadata = {
  title: "For Referring Physicians",
  description:
    "Refer a patient to Dr. Benjamin Ghiam for neuro-ophthalmology evaluation. Referral form, fax number, and turnaround times for referring physicians.",
};

export default function ForPhysiciansPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          For Referring Physicians
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          Refer a Patient to Dr. Ghiam
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Dr. Ghiam welcomes referrals from neurologists, ophthalmologists,
          optometrists, and primary care physicians. We strive to see urgent
          referrals within 24–48 hours.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
        {/* Form */}
        <div>
          <h2 className="text-2xl font-bold">Online Referral Form</h2>
          <p className="mt-2 text-muted-foreground">
            Complete the form below and our office will contact the patient to
            schedule. For emergent referrals, please call us directly.
          </p>
          <div className="mt-6">
            <ReferralForm />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Quick contact */}
          <div className="rounded-lg border p-6">
            <h3 className="text-lg font-semibold">Quick Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={PRACTICE.phoneHref}
                  className="flex items-center gap-3 text-sm hover:text-primary"
                  aria-label={`Call our office at ${PRACTICE.phone}`}
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  {PRACTICE.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Printer className="h-4 w-4 text-primary" aria-hidden="true" />
                Fax: {PRACTICE.fax}
              </li>
              <li>
                <a
                  href={`mailto:${PRACTICE.email}`}
                  className="flex items-center gap-3 text-sm hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  {PRACTICE.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Turnaround times */}
          <div className="rounded-lg border p-6">
            <h3 className="text-lg font-semibold">Appointment Availability</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <span className="font-medium">Emergent:</span> Same day
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <span className="font-medium">Urgent:</span> Within 24–48 hours
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <span className="font-medium">Routine:</span> Within 1–2 weeks
                </div>
              </li>
            </ul>
          </div>

          {/* What to include */}
          <div className="rounded-lg border p-6">
            <h3 className="text-lg font-semibold">What to Include</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Relevant clinical notes and history
              </li>
              <li className="flex items-start gap-3">
                <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                MRI/CT imaging (discs or upload links)
              </li>
              <li className="flex items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Visual field tests and OCT if available
              </li>
              <li className="flex items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Relevant lab work (CBC, ESR, CRP)
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
