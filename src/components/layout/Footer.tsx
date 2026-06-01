import { Link } from "@tanstack/react-router";
import { Phone, Mail, Clock, MapPin, Instagram, Facebook, Twitter, Youtube, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/common/Container";

const quickLinks = [
  { label: "Home", to: "/" as const },
  { label: "About us", to: "/about" as const },
  { label: "Contact Us", to: "/contact" as const },
  { label: "Service", to: "/services/$category" as const, params: { category: "motor" as const } },
  { label: "Blogs", to: "/blog" as const },
];

export function Footer() {
  return (
    <footer className="bg-lavender-soft mt-20">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              insureit helps you compare, buy and manage insurance policies with
              transparent advice and end-to-end claim support. Trusted by more
              than 15 million Indians.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Facebook, MessageCircle, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-card text-primary hover:bg-accent hover:text-accent-foreground transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-4 border-b border-accent/40 pb-2 inline-block">
              Quick link
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => {
                if ("params" in l) {
                  return (
                    <li key={l.label}>
                      <Link to={l.to} params={l.params} className="text-foreground hover:text-accent">
                        {l.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={l.label}>
                    <Link to={l.to} className="text-foreground hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-4 border-b border-accent/40 pb-2 inline-block">
              Contact US
            </h3>
            <ul className="space-y-3 text-sm text-foreground">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" /> +91 0101010101
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" /> hello@insureit.com
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-accent" /> Mon–Fri: 9:00AM – 6:00PM
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent mt-0.5" />
                Akshya Nagar 1st Block 1st Cross, Rammurthy nagar, Bangalore – 560016
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="bg-accent text-accent-foreground py-3 text-center text-xs">
        © {new Date().getFullYear()} insureit. All rights reserved.
      </div>
    </footer>
  );
}
