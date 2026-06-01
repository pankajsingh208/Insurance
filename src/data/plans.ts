export interface RecommendedPlan {
  id: string;
  badge: "BESTSELLER" | "New Fund Offer";
  title: string;
  description: string;
}

export const recommendedPlans: RecommendedPlan[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `rec-${i + 1}`,
  badge: i === 0 || i === 5 ? "BESTSELLER" : "New Fund Offer",
  title: "Wealth Plans/ULIPs",
  description: "Get 23.21% Returns (Benchmark: 16.65%) + 0 LTCG tax",
}));

export interface InsurancePlan {
  id: string;
  category: string;
  name: string;
  features: string[];
  price: string;
}

export const insurancePlans: InsurancePlan[] = [
  {
    id: "lic-tech-term-1",
    category: "life",
    name: "LIC Tech Term",
    features: ["₹1 Crore Life Cover", "99.04% Claim Settlement", "Critical Illness Add-on"],
    price: "₹490",
  },
  {
    id: "lic-tech-term-2",
    category: "life",
    name: "LIC Tech Term",
    features: ["₹1 Crore Life Cover", "99.04% Claim Settlement", "Critical Illness Add-on"],
    price: "₹490",
  },
  {
    id: "lic-tech-term-3",
    category: "life",
    name: "LIC Tech Term",
    features: ["₹1 Crore Life Cover", "99.04% Claim Settlement", "Critical Illness Add-on"],
    price: "₹490",
  },
];
