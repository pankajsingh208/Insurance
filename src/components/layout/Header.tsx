import { Link } from "@tanstack/react-router";
import { Phone, ChevronDown, Menu, X, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { categories } from "@/data/categories";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Plan", to: "/plans" as const },
  { label: "About us", to: "/about" as const },
];

export function Header() {
  const [activeCat, setActiveCat] = useState(categories[0].slug);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCategory = categories.find((c) => c.slug === activeCat) ?? categories[0];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav pill */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-lavender px-2 py-1.5">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-5 py-2 text-sm font-medium text-primary hover:bg-background/60 transition"
            >
              Services <ChevronDown className="h-4 w-4" />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                <div className="grid w-[640px] grid-cols-2 gap-2 rounded-2xl bg-card p-4 shadow-[var(--shadow-elevated)] border border-border">
                  <div className="space-y-1">
                    {categories.slice(0, 6).map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onMouseEnter={() => setActiveCat(c.slug)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                          activeCat === c.slug
                            ? "bg-lavender-soft text-primary"
                            : "text-foreground hover:bg-lavender-soft/60"
                        }`}
                      >
                        {c.label}
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                  <div className="border-l border-border pl-4 space-y-1">
                    {activeCategory.subcategories.map((sub) => (
                      <Link
                        key={sub}
                        to="/services/$category"
                        params={{ category: activeCategory.slug }}
                        className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-lavender-soft/60 transition"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-5 py-2 text-sm font-medium text-primary hover:bg-background/60 transition"
              activeProps={{ className: "bg-background text-accent" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/blog"
            className="rounded-full px-5 py-2 text-sm font-medium text-primary hover:bg-background/60 transition"
            activeProps={{ className: "bg-background text-accent" }}
          >
            Blogs
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex bg-accent text-accent-foreground hover:bg-accent/90 rounded-md">
            <Link to="/contact">
              Talk to Expert <Phone className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          {/* Mobile menu trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="mt-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-4 mb-2">
                  Services
                </p>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to="/services/$category"
                    params={{ category: c.slug }}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-lavender-soft"
                  >
                    {c.label}
                  </Link>
                ))}
                <div className="h-px bg-border my-3" />
                {[...navLinks, { label: "Blogs", to: "/blog" as const }, { label: "Contact", to: "/contact" as const }].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-lavender-soft"
                  >
                    {l.label}
                  </Link>
                ))}
                <Button asChild className="w-full bg-accent text-accent-foreground mt-4">
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>
                    Talk to Expert
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
