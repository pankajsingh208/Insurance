import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import { categories } from "@/data/categories";
import { useState } from "react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function FaqSection({ showTabs = true }: { showTabs?: boolean }) {
  const [active, setActive] = useState<string>("general");

  return (
    <section className="py-16">
      <Container className="max-w-4xl">
        <SectionHeading title="Frequently Asked Questions About Insurance" />

        {showTabs && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[{ slug: "general", label: "General" }, ...categories].map((c) => (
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
        )}

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-border rounded-lg bg-card px-4"
            >
              <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">
                {f.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {f.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
