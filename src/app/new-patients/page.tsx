import type { Metadata } from "next";
import {
  ClipboardList,
  CreditCard,
  Clock,
  Car,
  Phone,
  ArrowRight,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE } from "@/lib/constants";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "New Patients",
  description:
    "Information for new patients visiting Dr. Benjamin Ghiam — what to bring, what to expect, insurance, parking, and how to prepare for your first neuro-ophthalmology appointment.",
};

export default function NewPatientsPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            New Patients
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Your First Visit
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            We want your first appointment to be as smooth and productive as
            possible. Here&apos;s what to know before you come in.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* What to bring */}
          <div className="rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <ClipboardList
                  className="h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-2xl font-bold">What to Bring</h2>
              </div>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Photo ID (driver&apos;s license or passport)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Insurance card(s) — medical and vision if applicable
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  List of current medications and dosages
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Any prior medical records, imaging (MRI/CT discs or links), visual field tests, or OCT scans
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Referral paperwork from your doctor, if applicable
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Current glasses or contact lenses
                </li>
              </ul>
            </div>

          {/* What to expect */}
          <div className="rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-bold">What to Expect</h2>
              </div>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Please arrive 15 minutes early to complete paperwork
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  A comprehensive neuro-ophthalmic evaluation typically takes 60–90 minutes
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Your pupils may be dilated — bring sunglasses and consider having someone drive you home
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Dr. Ghiam will review your history, perform a thorough examination, and discuss findings with you in detail
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  Additional testing (visual fields, OCT, imaging) may be ordered during or after your visit
                </li>
              </ul>
            </div>

          {/* Insurance */}
          <div className="rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <CreditCard
                  className="h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-2xl font-bold">Insurance</h2>
              </div>
              <p className="mt-4 text-muted-foreground">
                We accept most major medical insurance plans. Please contact our
                office to verify your specific plan before your visit.
              </p>
              <p className="mt-3 text-muted-foreground">
                Neuro-ophthalmology visits are billed through your{" "}
                <strong className="text-foreground">medical</strong> insurance
                (not vision insurance), as these are medically necessary
                evaluations.
              </p>
              <a
                href={PRACTICE.phoneHref}
                className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Call to verify insurance
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </a>
            </div>

          {/* Location & parking */}
          <div className="rounded-lg border p-6">
              <div className="flex items-center gap-3">
                <Car className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="text-2xl font-bold">Location &amp; Parking</h2>
              </div>
              <p className="mt-4 text-muted-foreground">
                <strong className="text-foreground">{PRACTICE.name}</strong>
                <br />
                {PRACTICE.address.full}
              </p>
              <p className="mt-3 text-muted-foreground">
                Free parking is available in the building parking structure.
                Enter from Ventura Blvd and take the elevator to the 5th floor.
              </p>
              <a
                href={PRACTICE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Get directions
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Questions before your visit? We&apos;re happy to help.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <ButtonLink
              href={PRACTICE.phoneHref}
              size="lg"
              aria-label={`Call our office at ${PRACTICE.phone}`}
            >
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              {PRACTICE.phone}
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Contact Us Online
            </ButtonLink>
          </div>
        </div>
      </div>

      <CtaBanner
        heading="Ready to Schedule?"
        description="Call us or submit a request online — we'll get back to you within one business day."
      />
    </>
  );
}
