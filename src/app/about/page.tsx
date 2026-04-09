import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, GraduationCap, Hospital, Award, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE } from "@/lib/constants";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "About Dr. Ghiam",
  description:
    "Dr. Benjamin Kambiz Ghiam is a board-certified ophthalmologist and fellowship-trained neuro-ophthalmologist at Cedars-Sinai Medical Center, specializing in adult strabismus surgery.",
};

const credentials = [
  {
    icon: GraduationCap,
    title: "Fellowship Training",
    description: "Neuro-Ophthalmology fellowship with subspecialty expertise in adult strabismus surgery",
  },
  {
    icon: Award,
    title: "Board Certified",
    description: "Board-certified by the American Board of Ophthalmology",
  },
  {
    icon: Hospital,
    title: "Cedars-Sinai",
    description: "Staff physician at Cedars-Sinai Medical Center in Los Angeles",
  },
  {
    icon: Users,
    title: "Professional Memberships",
    description: "North American Neuro-Ophthalmology Society (NANOS), American Academy of Ophthalmology (AAO)",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary/50 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[300px_1fr]">
          <Image
            src="/images/doctor/dr-ghiam.jpeg"
            alt="Dr. Benjamin Kambiz Ghiam, neuro-ophthalmologist"
            width={300}
            height={400}
            className="rounded-2xl object-cover shadow-lg"
            priority
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              About
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              {PRACTICE.doctor}
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">
              Ophthalmology &middot; Neuro-Ophthalmology &middot; Strabismus
              Surgery
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Dr. Benjamin Kambiz Ghiam is a board-certified ophthalmologist and
              fellowship-trained neuro-ophthalmologist with expertise in adult
              ocular strabismus surgery. He is currently practicing as an
              associate alongside Dr. Nafiseh Hashemi at{" "}
              <a
                href="https://hashemieyecare.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                Hashemi Eye Care
              </a>{" "}
              in Encino, CA, and serves as staff at Cedars-Sinai Medical Center
              in Los Angeles.
            </p>
          </div>
        </div>
      </section>

      {/* Credentials grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" className="text-2xl font-bold">
          Credentials &amp; Affiliations
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {credentials.map((cred) => (
            <div
              key={cred.title}
              className="flex gap-4 rounded-lg border p-6"
            >
              <cred.icon
                className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-semibold">{cred.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cred.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold">Approach to Care</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Your vision is not just a sense — it&apos;s a gateway to
              experiencing life in its fullest. Dr. Ghiam&apos;s approach to
              care is holistic and personal, combining rigorous clinical
              evaluation with compassionate communication.
            </p>
            <p>
              Whether diagnosing a complex neuro-ophthalmic condition, performing
              strabismus surgery, or managing routine eye care, every patient
              receives a thorough evaluation and a clear explanation of their
              diagnosis and treatment options. Dr. Ghiam takes the time to answer
              questions and ensure patients feel informed and confident in their
              care plan.
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/for-physicians" variant="outline">
              Refer a Patient
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
