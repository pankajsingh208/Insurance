import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/home/HeroSection";
import { RecommendedPlans } from "@/components/home/RecommendedPlans";
import { InsurancePlansTabs } from "@/components/home/InsurancePlansTabs";
import { WhyUs } from "@/components/home/WhyUs";
import { Benefits } from "@/components/home/Benefits";
import { PartnersStrip } from "@/components/common/PartnersStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "insureit — Fast Deals. Secure Transactions. Trusted Service." },
      {
        name: "description",
        content:
          "Compare and buy insurance with 18 years of trust, 127k+ claims served and zero spam.",
      },
      { property: "og:title", content: "insureit — Insurance made simple" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <HeroSection />
      <RecommendedPlans />
      <InsurancePlansTabs />
      <WhyUs />
      <Benefits />
      <PartnersStrip />
      <Testimonials />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
