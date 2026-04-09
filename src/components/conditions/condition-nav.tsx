import Link from "next/link";
import { conditions } from "@/lib/conditions";

export function ConditionNav({ currentSlug }: { currentSlug: string }) {
  return (
    <nav aria-label="Conditions" className="space-y-1">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Conditions We Treat
      </h3>
      <ul className="space-y-1">
        {conditions.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/conditions/${c.slug}`}
              className={`block rounded-md px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                c.slug === currentSlug
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
              aria-current={c.slug === currentSlug ? "page" : undefined}
            >
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
