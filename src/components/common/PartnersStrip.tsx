import { partners } from "@/data/partners";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function PartnersStrip() {
  return (
    <section className="py-16 bg-lavender-soft">
      <Container>
        <SectionHeading
          title="Our Insurance Partners"
          subtitle="We work with India's most trusted insurers so you can compare the best plans in one place."
        />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {partners.map((p) => (
            <div
              key={p.name}
              className="group flex h-24 items-center justify-center rounded-xl bg-card p-4 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
            >
              <img
                src={p.logo}
                alt={p.name}
                loading="lazy"
                className="max-h-14 max-w-full object-contain opacity-90 transition group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
