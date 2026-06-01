import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/common/Container";
import { Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function Testimonials() {
  return (
    <section className="py-16 bg-lavender-soft relative overflow-hidden">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            What Our Customers Are Saying
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Real experiences from our happy customers who trust us for fast, secure,
            and reliable insurance solutions.
          </p>
          <Button asChild variant="outline" className="mt-5 rounded-full border-accent/40 text-primary">
            <Link to="/blog">View All</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {testimonials.map((t) => (
            <article key={t.name} className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)]">
              <p className="font-semibold text-primary text-sm">{t.name}</p>
              <p className="mt-2 font-medium text-foreground">"{t.title}"</p>
              <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-star text-star" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
