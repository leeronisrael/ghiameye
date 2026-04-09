import Link from "next/link";
import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PRACTICE, NAV_LINKS } from "@/lib/constants";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex flex-col leading-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <span className="text-lg font-bold tracking-tight text-foreground">
            {PRACTICE.doctorShort}
          </span>
          <span className="text-xs text-muted-foreground">
            Neuro-Ophthalmology &amp; Strabismus
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {link.label}
                </Link>
                {"children" in link && link.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="min-w-56 rounded-lg border bg-popover p-2 shadow-lg">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href={PRACTICE.phoneHref}
            size="sm"
            className="hidden sm:inline-flex"
            aria-label={`Call our office at ${PRACTICE.phone}`}
          >
            <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
            {PRACTICE.phone}
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
