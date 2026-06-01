import {
  Car,
  HeartPulse,
  Users,
  Briefcase,
  ShieldCheck,
  TrendingUp,
  Bike,
  type LucideIcon,
} from "lucide-react";

export type CategorySlug =
  | "motor"
  | "car"
  | "health"
  | "life"
  | "term"
  | "investment"
  | "business";

export interface Category {
  slug: CategorySlug;
  label: string;
  icon: LucideIcon;
  subcategories: string[];
  tagline: string;
  description: string;
  keyPoints: string[];
}

export const categories: Category[] = [
  {
    slug: "motor",
    label: "Motor Insurance",
    icon: Bike,
    subcategories: [
      "Third-Party Insurance",
      "Comprehensive Insurance",
      "Own Damage (OD) Insurance",
      "Two-Wheeler Insurance",
      "New or old",
    ],
    tagline: "Protection for every ride.",
    description:
      "Motor insurance is financial protection that covers the cost of damages caused by accidents, natural disasters, or third-party liabilities involving your vehicle.",
    keyPoints: [
      "Covers repair costs after an accident",
      "Protects against theft, fire, and natural damage",
      "Pays for third-party injury or property damage",
    ],
  },
  {
    slug: "car",
    label: "Car Insurance",
    icon: Car,
    subcategories: ["Third-Party", "Comprehensive", "Own Damage", "Zero Dep"],
    tagline: "Drive with peace of mind.",
    description:
      "Car insurance is a type of financial protection that helps cover the cost of damages caused by accidents, theft, natural disasters, or third-party liabilities involving your car.",
    keyPoints: [
      "Covers repair costs for your car after an accident",
      "Provides financial protection against theft, fire, or natural damage",
      "Helps pay for third-party injury or property damage claims",
    ],
  },
  {
    slug: "health",
    label: "Health Insurance",
    icon: HeartPulse,
    subcategories: ["Individual", "Family Floater", "Senior Citizen", "Critical Illness"],
    tagline: "Care when you need it most.",
    description:
      "Health insurance covers medical expenses for hospitalisation, surgeries and treatment so you never have to choose between your savings and your wellbeing.",
    keyPoints: [
      "Cashless treatment at 10,000+ network hospitals",
      "Covers pre & post hospitalisation expenses",
      "Tax benefits under section 80D",
    ],
  },
  {
    slug: "life",
    label: "Life Insurance",
    icon: Users,
    subcategories: ["Whole Life", "Endowment", "ULIP", "Money Back"],
    tagline: "Lifelong security for your family.",
    description:
      "Life insurance ensures your family is financially secure even when you're not around. Choose a plan that builds long-term value alongside protection.",
    keyPoints: [
      "Guaranteed life cover up to ₹2 Cr",
      "Tax-free maturity benefits",
      "Optional riders for critical illness",
    ],
  },
  {
    slug: "term",
    label: "Term Insurance",
    icon: ShieldCheck,
    subcategories: ["Pure Term", "Return of Premium", "Increasing Cover"],
    tagline: "Pure protection at the lowest cost.",
    description:
      "Term insurance offers a high life cover at the most affordable premiums so your family is fully protected at every life stage.",
    keyPoints: [
      "Cover up to ₹1 Cr starting at ₹490/month",
      "99.04% claim settlement ratio",
      "Add critical illness rider",
    ],
  },
  {
    slug: "investment",
    label: "Investment Plans",
    icon: TrendingUp,
    subcategories: ["ULIP", "Guaranteed Returns", "Pension", "Child Plan"],
    tagline: "Grow wealth, protect dreams.",
    description:
      "Investment plans combine insurance and market-linked returns so your money keeps working for your future goals.",
    keyPoints: [
      "23.21% returns (benchmark 16.65%)",
      "0 LTCG tax on payouts",
      "Switch funds anytime",
    ],
  },
  {
    slug: "business",
    label: "Business Insurance",
    icon: Briefcase,
    subcategories: ["Group Health", "Liability", "Property", "Cyber"],
    tagline: "Cover for what you've built.",
    description:
      "Business insurance protects your assets, employees and operations from unforeseen events so growth never stalls.",
    keyPoints: [
      "Group health for teams of any size",
      "Property + fire + theft coverage",
      "Cyber liability for digital businesses",
    ],
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
