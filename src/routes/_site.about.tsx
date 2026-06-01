import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PartnersStrip } from "@/components/common/PartnersStrip";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About us — insureit" },
      {
        name: "description",
        content:
          "18 years protecting Indian families. Independent advice, complete claim support, zero spam.",
      },
      { property: "og:title", content: "About us — insureit" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Container className="py-16 max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">About insureit</p>
        <h1 className="mt-3 text-3xl md:text-5xl font-bold text-primary">
          Your safety, our promise.
        </h1>
        <p className="mt-6 text-base text-muted-foreground">
          Since 2008, insureit has helped more than 15 million Indians protect what matters most.
          We exist to make insurance simple, transparent, and human — from the first quote to a
          successful claim.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { value: "18+", label: "Years established" },
            { value: "127k+", label: "Claims served" },
            { value: "4.7★", label: "Rated on Google" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border p-6">
              <p className="text-3xl font-bold text-primary">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-left space-y-4 text-sm leading-relaxed text-foreground">
          <h2 className="text-xl font-bold text-primary">Our mission</h2>
          <p>
            We believe insurance should never feel like a sales pitch. Our advisors are paid to
            recommend the right plan — not the most expensive one. Every recommendation begins
            with your goals, your family, and your budget.
          </p>
          <h2 className="text-xl font-bold text-primary pt-3">What you can expect</h2>
          <p>
            Independent comparison across 25+ insurers, transparent pricing, dedicated claim
            assistance, and a zero-spam promise — we only reach out when you ask us to.
          </p>
        </div>
      </Container>
      <PartnersStrip />
      <CtaBanner />
    </>
  );
}
