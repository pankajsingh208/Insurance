import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { CtaBanner } from "@/components/common/CtaBanner";
import { categories } from "@/data/categories";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_site/plans")({
  head: () => ({
    meta: [
      { title: "Insurance plans — insureit" },
      { name: "description", content: "Browse all insurance plans available on insureit." },
      { property: "og:title", content: "Insurance plans — insureit" },
      { property: "og:url", content: "/plans" },
    ],
    links: [{ rel: "canonical", href: "/plans" }],
  }),
  component: PlansPage,
});

function PlansPage() {
  return (
    <>
      <Container className="py-14">
        <h1 className="text-3xl md:text-4xl font-bold text-primary text-center">
          Find the right plan for you
        </h1>
        <p className="mt-3 text-center text-sm text-muted-foreground max-w-xl mx-auto">
          Explore plans across every category. Compare, customise and buy in minutes.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.slug}
                to="/services/$category"
                params={{ category: c.slug }}
                className="group rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] hover:border-accent transition"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lavender">
                  <Icon className="h-6 w-6 text-accent" />
                </span>
                <h2 className="mt-4 font-semibold text-primary">{c.label}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{c.tagline}</p>
                <p className="mt-4 text-sm text-foreground">{c.description}</p>
                <Button variant="link" className="mt-3 p-0 text-accent">
                  Explore plans →
                </Button>
              </Link>
            );
          })}
        </div>
      </Container>
      <CtaBanner />
    </>
  );
}
