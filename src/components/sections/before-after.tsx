import Image from "next/image";

export function BeforeAfter() {
  return (
    <section aria-labelledby="results-heading" className="border-t border-primary/10 bg-primary/5 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 id="results-heading" className="text-center text-3xl font-bold">
        Strabismus Surgery Results
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
        Before and after photographs demonstrating eye realignment following
        adult strabismus surgery performed by Dr. Ghiam.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <figure>
          <Image
            src="/images/before-after/strabismus-before-after-1.png"
            alt="Patient with esotropia before strabismus surgery on the left, and the same patient with corrected eye alignment after surgery on the right"
            width={600}
            height={400}
            className="rounded-lg border"
          />
          <figcaption className="mt-2 text-center text-sm text-muted-foreground">
            Esotropia correction — before (left) and after (right) surgery
          </figcaption>
        </figure>
        <figure>
          <Image
            src="/images/before-after/strabismus-before-after-2.png"
            alt="Patient with strabismus before corrective surgery on the left, and the same patient with aligned eyes after surgery on the right"
            width={600}
            height={400}
            className="rounded-lg border"
          />
          <figcaption className="mt-2 text-center text-sm text-muted-foreground">
            Eye misalignment correction — before (left) and after (right) surgery
          </figcaption>
        </figure>
      </div>
      </div>
    </section>
  );
}
