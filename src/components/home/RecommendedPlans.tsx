import { recommendedPlans } from "@/data/plans";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export function RecommendedPlans() {
  return (
    <section className="py-16 bg-lavender">
      <Container>
        <SectionHeading title="Buy Best Recommended Insurance" />
        <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {recommendedPlans.map((p) => {
            const isBestSeller = p.badge === "BESTSELLER";
            return (
              <article
                key={p.id}
                className={`rounded-xl bg-card p-4 shadow-[var(--shadow-card)] border ${
                  isBestSeller ? "border-accent/60" : "border-transparent"
                }`}
              >
                <span
                  className={`inline-block rounded-md px-3 py-1 text-[10px] font-semibold tracking-wide ${
                    isBestSeller
                      ? "bg-accent text-accent-foreground"
                      : "bg-lavender text-primary border border-accent/30"
                  }`}
                >
                  {p.badge}
                </span>
                <h3 className="mt-3 font-semibold text-primary text-base">{p.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline" className="rounded-full border-accent/40">
            <Link to="/plans">View More</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
