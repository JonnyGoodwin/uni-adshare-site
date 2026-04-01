import { HeroSection } from "@/components/hero-section";
import { FitSection } from "@/components/fit-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <div className="mx-auto max-w-6xl px-6">
        <hr className="border-border" />
      </div>
      <FitSection />
      <div className="mx-auto max-w-6xl px-6">
        <hr className="border-border" />
      </div>
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
