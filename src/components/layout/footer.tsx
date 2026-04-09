import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { PRACTICE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Practice info */}
          <div>
            <h2 className="text-base font-bold">{PRACTICE.doctor}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Neuro-Ophthalmology &amp; Strabismus Surgery
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              at {PRACTICE.name}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={PRACTICE.phoneHref}
                  className="inline-flex items-center gap-2 text-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  aria-label={`Call our office at ${PRACTICE.phone}`}
                >
                  <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {PRACTICE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PRACTICE.email}`}
                  className="inline-flex items-center gap-2 text-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {PRACTICE.email}
                </a>
              </li>
              <li>
                <a
                  href={PRACTICE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {PRACTICE.address.full}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                { label: "New Patients", href: "/new-patients" },
                { label: "For Referring Physicians", href: "/for-physicians" },
                { label: "About Dr. Ghiam", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {PRACTICE.doctor}. All rights
            reserved. This website is for informational purposes only and does
            not constitute medical advice. Always consult a qualified healthcare
            provider for diagnosis and treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
