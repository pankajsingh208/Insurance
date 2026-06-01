import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { categories, type CategorySlug } from "@/data/categories";
import { Star, Building2, Users, ChevronDown } from "lucide-react";

const heroCategories = categories.slice(0, 4);

export function HeroSection() {
  const [active, setActive] = useState<CategorySlug>("motor");

  return (
    <section className="bg-background">
      <Container className="pt-6 pb-12">
        {/* Discount banner */}
        <div className="inline-flex items-center gap-2 rounded-full bg-success/15 text-success px-3 py-1 text-xs font-semibold">
          🏷️ SAVE 23% today (18% GST + 5% online discount)
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 items-center">
          {/* Left: Headline + categories + form */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.1]">
              <span className="text-accent">Fast Deals. Secure Transactions.</span>{" "}
              <span className="text-primary">Trusted Service.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              Experience a smarter way to compare and buy insurance with fast deal
              closures, secure transactions, and a service you can always trust.
            </p>

            <div className="mt-7 flex gap-3 flex-wrap">
              {heroCategories.map((c) => {
                const Icon = c.icon;
                const isActive = active === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setActive(c.slug)}
                    className={`relative flex flex-col items-center gap-2 w-28 rounded-2xl border p-3 transition duration-300 hover:-translate-y-1 ${
                      isActive
                        ? "bg-lavender border-accent text-primary shadow-sm"
                        : "bg-card border-border text-foreground hover:border-accent/40"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
                        isActive ? "bg-accent/15" : "bg-lavender-soft"
                      }`}
                    >
                      <Icon className="h-6 w-6 text-accent" />
                    </span>
                    <span className="text-sm font-medium">{c.label.split(" ")[0]}</span>
                    {isActive && (
                      <ChevronDown className="absolute -bottom-3 h-4 w-4 text-accent" />
                    )}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/contact";
              }}
              className="mt-8 flex max-w-md gap-2 rounded-xl bg-lavender-soft p-1.5"
            >
              <Input
                name="mobile"
                placeholder="Enter Mobile Number"
                className="flex-1 border-none bg-transparent focus-visible:ring-0 shadow-none text-base"
              />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Start
              </Button>
            </form>
          </div>

          {/* Right: Hero card - larger and square */}
          <div className="animate-fade-in-up [animation-delay:120ms]">
            <div
              className="relative aspect-square w-full max-w-[520px] mx-auto rounded-3xl overflow-hidden text-primary-foreground p-8 flex flex-col justify-end shadow-[var(--shadow-elevated)] hover-lift"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.27 0.12 275), oklch(0.45 0.22 285))",
              }}
            >
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
              <div className="relative z-10">
                <p className="text-base opacity-90">do you have</p>
                <h2 className="text-6xl md:text-7xl font-extrabold text-primary-foreground leading-none mt-2">
                  Motor
                </h2>
                <h2 className="text-6xl md:text-7xl font-extrabold text-warning leading-none">
                  Insurance?
                </h2>
                <div className="mt-5 rounded-md bg-warning/95 text-primary px-4 py-3 text-sm max-w-sm">
                  insureit's Motor Insurance provides coverage for vehicles, protecting
                  against accidents, theft, and damage.
                </div>
              </div>
              <div className="absolute top-5 right-5 flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-3 gap-3 max-w-2xl">
          <Stat icon={<Star className="h-5 w-5 fill-star text-star" />} value="4.7" label="Rated on Google" />
          <Stat icon={<Building2 className="h-5 w-5 text-accent" />} value="18 Years +" label="Established for" />
          <Stat icon={<Users className="h-5 w-5 text-accent" />} value="127k+" label="Claims Served" />
        </div>
      </Container>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
      {icon}
      <div className="leading-tight">
        <p className="text-sm font-bold text-primary">{value}</p>
        <p className="text-[11px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
