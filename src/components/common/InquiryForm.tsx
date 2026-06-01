import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Thank you! Our advisor will reach out shortly.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 500);
  };

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="space-y-3">
        <Input name="mobile" placeholder="Enter Mobile Number" required className="bg-background" />
        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          {submitting ? "Sending…" : "Get Start"}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input name="name" placeholder="Enter Full Name" required className="h-12 bg-background" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="mobile" placeholder="Enter mobile number" required className="h-12 bg-background" />
        <Select name="insurance">
          <SelectTrigger className="h-12 bg-background">
            <SelectValue placeholder="Select insurance" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea name="message" placeholder="Enter Message" rows={5} className="bg-background" />
      <div className="flex justify-end">
        <Button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6"
        >
          {submitting ? "Submitting…" : "Submit"}
        </Button>
      </div>
    </form>
  );
}
