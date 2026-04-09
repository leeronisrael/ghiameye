import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Condition } from "@/lib/conditions";
import { ConditionNav } from "./condition-nav";
import { FaqSection } from "./faq-section";
import { ConditionCta } from "./condition-cta";
import { MedicalConditionSchema } from "@/components/schema/medical-condition-schema";
import { FaqSchema } from "@/components/schema/faq-schema";

export function ConditionLayout({
  condition,
  children,
}: {
  condition: Condition;
  children?: React.ReactNode;
}) {
  return (
    <>
      <MedicalConditionSchema condition={condition} />
      <FaqSchema faqs={condition.faqs} />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </li>
            <li>
              <span className="font-medium text-foreground">
                {condition.title}
              </span>
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
          {/* Main content */}
          <article>
            <header className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {condition.subtitle}
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                {condition.title}
              </h1>
            </header>

            <div className="space-y-8">
              {/* Overview */}
              <section>
                <h2 className="text-2xl font-bold">
                  What is {condition.title}?
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {condition.overview}
                </p>
              </section>

              {/* Symptoms */}
              <section>
                <h2 className="text-2xl font-bold">Symptoms</h2>
                <ul className="mt-3 space-y-2">
                  {condition.symptoms.map((symptom, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Diagnosis */}
              <section>
                <h2 className="text-2xl font-bold">Diagnosis</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {condition.diagnosis}
                </p>
              </section>

              {/* Treatment */}
              <section>
                <h2 className="text-2xl font-bold">Treatment</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {condition.treatment}
                </p>
              </section>

              {/* Why neuro-ophthalmologist */}
              <section className="rounded-lg border-l-4 border-primary bg-muted/30 p-6">
                <h2 className="text-2xl font-bold">
                  Why See a Neuro-Ophthalmologist?
                </h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {condition.whyNeuroOphthalmologist}
                </p>
              </section>

              {/* Extra content slot (e.g., before/after photos for strabismus) */}
              {children}

              {/* FAQ */}
              <FaqSection faqs={condition.faqs} />

              {/* CTA */}
              <ConditionCta conditionTitle={condition.title} />
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <ConditionNav currentSlug={condition.slug} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
