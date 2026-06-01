import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Container } from "./Container";

export function CtaBanner() {
  return (
    <section className="bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 100%, rgba(255,255,255,0.18), transparent 40%)",
        }}
      />
      <Container className="relative py-16 text-center">
        <p className="text-xs tracking-[0.3em] uppercase opacity-80">Take action today</p>
        <h2 className="mt-3 text-2xl md:text-4xl font-bold text-primary-foreground">
          Secure Your Family's Future Today
        </h2>
        <p className="mt-3 text-sm md:text-base opacity-90 max-w-xl mx-auto">
          Compare top insurance plans and choose the best protection. Trusted by 15 Mn+ Indians.
        </p>
        <Button
          asChild
          variant="outline"
          className="mt-6 bg-transparent border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-md px-8"
        >
          <Link to="/contact">Talk to Advisor</Link>
        </Button>
        <p className="mt-4 text-xs opacity-80">
          100% Free Comparison • Data 100% Secure • IRDAI Registered
        </p>
      </Container>
    </section>
  );
}
