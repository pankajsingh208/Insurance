import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { InquiryForm } from "@/components/common/InquiryForm";
import { PartnersStrip } from "@/components/common/PartnersStrip";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import { getCategory } from "@/data/categories";

export const Route = createFileRoute("/_site/services/$category")({
  loader: ({ params }) => {
    const cat = getCategory(params.category);
    if (!cat) throw notFound();
    return cat;
  },
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.label ?? "Insurance"} — insureit` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: `${loaderData?.label ?? ""} — insureit` },
      { property: "og:url", content: `/services/${params.category}` },
    ],
    links: [{ rel: "canonical", href: `/services/${params.category}` }],
  }),
  component: ServicePage,
});

function ServicePage() {
  const cat = Route.useLoaderData();

  return (
    <>
      <section className="bg-lavender-soft">
        <Container className="py-12 grid gap-8 lg:grid-cols-[2fr_1fr] items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary">{cat.label}</h1>
            <p className="mt-3 text-sm text-muted-foreground max-w-xl">
              We'd love to hear from you! Whether you have a question, feedback, or need
              support, feel free to get in touch with us. Our team is here to assist you and will
              respond as quickly as possible.
            </p>
          </div>
          <div className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)]">
            <p className="font-semibold text-primary mb-3">Request a Free Consultation</p>
            <InquiryForm compact />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-5xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold">What Is {cat.label}?</h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-3xl mx-auto">{cat.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 text-left">
            {cat.keyPoints.map((p: string) => (
              <div key={p} className="rounded-lg border border-border p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{p}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="max-w-4xl space-y-6 text-sm leading-relaxed">
          <h3 className="text-lg font-bold text-primary">
            Key Factors to Consider While Choosing a {cat.label} Plan
          </h3>
          <p>
            While choosing an insurance policy, you have to find the policy that meets your
            expectations and fulfils your requirements. Here are the key factors to consider
            before selecting a {cat.label.toLowerCase()} policy.
          </p>
          {[
            "Type of Coverage: The policy's coverage is its primary component. Although some insurers require personal accident coverage, third-party liability is most common.",
            "Insured Declared Value (IDV): The IDV is the current market value of your asset. Higher IDV means higher premium but also higher payout.",
            "Add-on Covers: Popular add-ons include Zero Depreciation, Roadside Assistance, and Engine Protection.",
            "Claim Settlement Ratio: Look for insurers with a CSR between 95–98% to ensure smooth settlement.",
            "Network of Cashless Garages/Hospitals: A wide network means convenient, paperless claims wherever you are.",
            "Premium Cost: Balance coverage and affordability. Compare plans from multiple insurers before deciding.",
          ].map((line, i) => (
            <p key={i}>
              {i + 1}. {line}
            </p>
          ))}

          <h3 className="text-lg font-bold text-primary pt-4">
            Benefits of Buying {cat.label}
          </h3>
          <ol className="list-decimal list-inside space-y-1.5">
            <li>Financial Protection against unexpected expenses.</li>
            <li>Peace of Mind for you and your family.</li>
            <li>Tax Benefits under sections 80C and 80D.</li>
            <li>Cashless services across an extensive network.</li>
            <li>End-to-end advisory and claim support from insureit.</li>
            <li>Flexible add-ons that grow with your needs.</li>
          </ol>

          <p className="pt-4">
            Ready to get started?{" "}
            <Link to="/contact" className="text-accent font-medium underline">
              Talk to an advisor →
            </Link>
          </p>
        </Container>
      </section>

      <PartnersStrip />
      <FaqSection showTabs={false} />
      <CtaBanner />
    </>
  );
}
