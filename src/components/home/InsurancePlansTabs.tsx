import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { categories } from "@/data/categories";
import { insurancePlans } from "@/data/plans";
import { Button } from "@/components/ui/button";

export function InsurancePlansTabs() {
  const [active, setActive] = useState("life");

  return (
    <section className="py-16">
      <Container>
        <SectionHeading title="Our Insurance Plans" />
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.slug)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                active === c.slug
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-lavender-soft"
              }`}
            >
              {c.label.replace(" Insurance", "").replace(" Plans", "")}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {insurancePlans.map((p) => (
            <article key={p.id} className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lavender">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                </span>
                <h3 className="font-semibold text-primary">{p.name}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" /> {f}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-2xl font-bold text-primary">
                {p.price} <span className="text-xs font-normal text-muted-foreground">/ month</span>
              </p>
              <Button asChild className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/contact">Get Free Quote</Link>
              </Button>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
