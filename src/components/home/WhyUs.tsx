import { Container } from "@/components/common/Container";

export function WhyUs() {
  return (
    <section className="py-16">
      <Container className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center lg:text-left">
            Why insureit?
          </h2>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            We've spent two decades helping families and businesses choose the
            right cover at the right time. Our advice is independent, our process
            is transparent, and our promise is simple — your peace of mind comes
            first. From your first quote to a successful claim, we walk every
            step with you so insurance feels less like paperwork and more like
            partnership.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Tile color="bg-warning/15 border-l-warning" title="Always on Your Side" body="We work for you—not insurers. Every recommendation is made with your best interest in mind." />
          <Tile color="bg-success/15 border-l-success" title="Complete Claim Support" body="From filing to settlement, we're with you at every step to ensure a smooth claim experience." />
          <Tile color="bg-accent/10 border-l-accent" title="Zero Spam Promise" body="No unwanted calls. We connect only when you request." />
          <Tile color="bg-lavender border-l-primary" title="18 Years of Trust" body="Proven track record across 127,000+ settled claims." />
        </div>
      </Container>
    </section>
  );
}

function Tile({ color, title, body }: { color: string; title: string; body: string }) {
  return (
    <div className={`rounded-lg p-4 border-l-4 ${color}`}>
      <p className="font-semibold text-primary text-sm">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{body}</p>
    </div>
  );
}
