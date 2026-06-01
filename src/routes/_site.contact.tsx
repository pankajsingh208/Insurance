import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { InquiryForm } from "@/components/common/InquiryForm";
import { Send, Headphones } from "lucide-react";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact us — insureit" },
      {
        name: "description",
        content:
          "Talk to an insureit expert. We respond within one business day to every enquiry.",
      },
      { property: "og:title", content: "Contact us — insureit" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Container className="py-16 grid gap-10 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-primary">Support & Assistance</h1>
        <p className="mt-4 text-muted-foreground max-w-md">
          We'd love to hear from you! Whether you have a question, feedback, or need support,
          feel free to get in touch with us. Our team is here to assist you and will respond
          as quickly as possible.
        </p>

        <div className="mt-8 space-y-4">
          <ContactBlock icon={<Send className="h-5 w-5 text-accent" />} label="General Enquiries" value="hello@insureit.com" />
          <ContactBlock icon={<Headphones className="h-5 w-5 text-accent" />} label="Customer Sales Enquiries" value="+91 988 888 8888" />
        </div>
      </div>

      <div className="rounded-2xl bg-muted/40 p-6 md:p-8">
        <h2 className="text-lg font-bold text-primary uppercase tracking-wide mb-5">
          Inquiry Form
        </h2>
        <InquiryForm />
      </div>
    </Container>
  );
}

function ContactBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)]">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender">
        {icon}
      </span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-semibold text-primary">{value}</p>
      </div>
    </div>
  );
}
