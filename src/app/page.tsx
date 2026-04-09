import { Hero } from "@/components/sections/hero";
import { TrustSignals } from "@/components/sections/trust-signals";
import { ServicesOverview } from "@/components/sections/services-overview";
import { BeforeAfter } from "@/components/sections/before-after";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSignals />
      <ServicesOverview />
      <BeforeAfter />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
