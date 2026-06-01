import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";

const items = [
  {
    title: "Personalized for You",
    body: "Insurance solutions designed around your unique needs.",
  },
  {
    title: "Hassle-Free Experience",
    body: "Quick, smooth, and on your terms — no interruptions.",
  },
  {
    title: "End-to-End Assistance",
    body: "From quote to claim, our advisors stay with you the whole journey.",
  },
];

export function Benefits() {
  return (
    <section className="py-16 bg-lavender">
      <Container>
        <div className="rounded-2xl border border-dashed border-accent/40 p-6 md:p-10">
          <h2 className="text-center text-xl md:text-2xl font-bold text-primary">
            Benefits of Buying from insureit
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center">
            {items.map((it, i) => (
              <Fragment key={it.title}>
                <article className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)] relative hover-lift">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="font-semibold text-primary text-base mt-2">{it.title}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{it.body}</p>
                </article>
                {i < items.length - 1 && (
                  <ChevronRight className="hidden md:block h-5 w-5 text-accent mx-auto" />
                )}
              </Fragment>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button
              asChild
              className="group rounded-full bg-accent text-accent-foreground hover:bg-accent/90 px-6 h-11 shadow-[var(--shadow-card)]"
            >
              <Link to="/contact">
                Get Started Now
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
