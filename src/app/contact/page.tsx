import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Printer } from "lucide-react";
import { PRACTICE } from "@/lib/constants";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Dr. Benjamin Ghiam's office in Encino, CA. Phone, email, directions, and online contact form for appointments and inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Contact
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Get in Touch</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          We&apos;re here to help. Call us directly for the fastest response, or
          send a message through the form below.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Contact form */}
        <div>
          <h2 className="text-2xl font-bold">Send a Message</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            For medical emergencies, call 911 or go to your nearest emergency
            room. This form is not for urgent medical questions.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        {/* Contact info sidebar */}
        <aside className="space-y-6">
          {/* Phone — most prominent */}
          <div className="rounded-lg border border-primary/30 bg-muted/30 p-6">
              <h3 className="text-lg font-semibold">Call Us</h3>
              <a
                href={PRACTICE.phoneHref}
                className="mt-3 flex items-center gap-3 text-2xl font-bold text-primary hover:underline"
                aria-label={`Call our office at ${PRACTICE.phone}`}
              >
                <Phone className="h-6 w-6" aria-hidden="true" />
                {PRACTICE.phone}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Fastest way to schedule or ask about urgent referrals.
              </p>
          </div>

          {/* Other contact methods */}
          <div className="rounded-lg border p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Printer className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Fax</h3>
                  <p className="text-sm text-muted-foreground">{PRACTICE.fax}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a
                    href={`mailto:${PRACTICE.email}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {PRACTICE.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-sm text-muted-foreground">
                    {PRACTICE.name}
                    <br />
                    {PRACTICE.address.full}
                  </p>
                  <a
                    href={PRACTICE.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    Get directions
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Office Hours</h3>
                  <ul className="text-sm text-muted-foreground">
                    {PRACTICE.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-lg border">
            <iframe
              src={PRACTICE.googleMapsEmbed}
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location at 16542 Ventura Blvd, Suite 515, Encino, CA"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
