export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  readingTime: string;
  image: string;
  featured?: boolean;
  body: string[];
}

const insurancePhone =
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80";
const policyTablet =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80";
const advisorMeeting =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80";
const lifeInsurancePolicy =
  "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80";
const handingPolicy =
  "https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=80";
const writingDesk =
  "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80";

const lorem = [
  "The standard insurance overview begins with risk pooling — many policyholders contribute small premiums so that a few who suffer losses receive significant payouts. Designed well, this turns unpredictable expenses into a manageable monthly cost.",
  "Modern insurers underwrite using a mix of historical data, demographic patterns and lifestyle indicators. The result is a tailored premium that reflects how likely you are to make a claim while still keeping cover affordable.",
  "Picking a policy is rarely about price alone. Coverage limits, exclusions, claim-settlement ratio and add-on riders matter just as much. Always compare two or three insurers before committing.",
  "When in doubt, talk to a certified advisor. A short consultation often surfaces gaps in your existing cover and identifies tax-saving opportunities you may have missed.",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-the-right-insurance",
    title:
      "Choosing the right insurance plan: a complete guide for first-time buyers",
    excerpt:
      "Explore our carefully curated guidance designed to help you make confident insurance decisions.",
    readingTime: "20 Mins",
    image: advisorMeeting,
    featured: true,
    body: lorem,
  },
  {
    slug: "policy-add-ons-explained",
    title:
      "Policy add-ons explained: what's worth paying extra for in 2026",
    excerpt:
      "Explore our carefully curated guidance designed to help you make confident insurance decisions.",
    readingTime: "20 Mins",
    image: policyTablet,
    featured: true,
    body: lorem,
  },
  {
    slug: "car-exhaust-white-smoke",
    title: "White smoke from your car exhaust? Here's what it means",
    excerpt: "A quick diagnostic guide before you call your insurer.",
    readingTime: "20 Mins",
    image: advisorMeeting,
    body: lorem,
  },
  {
    slug: "life-policy-claim-process",
    title: "How life insurance claim settlement actually works",
    excerpt: "A behind-the-scenes look at what happens once you file a claim.",
    readingTime: "20 Mins",
    image: lifeInsurancePolicy,
    body: lorem,
  },
  {
    slug: "handing-over-policy",
    title: "When to switch your insurance provider — the honest checklist",
    excerpt: "Five signs it's time for a fresh policy review.",
    readingTime: "20 Mins",
    image: handingPolicy,
    body: lorem,
  },
  {
    slug: "insurance-on-phone",
    title: "Buying insurance from your phone: what to watch out for",
    excerpt: "Convenience is great. Read these tips before you click 'Pay'.",
    readingTime: "20 Mins",
    image: insurancePhone,
    body: lorem,
  },
  {
    slug: "advisor-meeting",
    title: "What to expect from your first advisor consultation",
    excerpt: "Come prepared with these documents and questions.",
    readingTime: "20 Mins",
    image: advisorMeeting,
    body: lorem,
  },
  {
    slug: "life-policy-comparison",
    title: "Comparing life insurance plans without losing your mind",
    excerpt: "A simple framework to evaluate three policies in ten minutes.",
    readingTime: "20 Mins",
    image: lifeInsurancePolicy,
    body: lorem,
  },
  {
    slug: "writing-policy",
    title: "Reading the fine print: clauses that matter most",
    excerpt: "Three sections of your policy document you must not skip.",
    readingTime: "20 Mins",
    image: writingDesk,
    body: lorem,
  },
  {
    slug: "insurance-on-phone-2",
    title: "Mobile-first insurance: the next decade of personal finance",
    excerpt: "How digital-first insurers are reshaping customer experience.",
    readingTime: "20 Mins",
    image: insurancePhone,
    body: lorem,
  },
  {
    slug: "policy-tablet-review",
    title: "Annual policy review checklist for busy professionals",
    excerpt: "Twenty minutes a year keeps your portfolio healthy.",
    readingTime: "20 Mins",
    image: policyTablet,
    body: lorem,
  },
  {
    slug: "writing-renewal",
    title: "Renewing on time: a small habit with big payoff",
    excerpt: "Lapsed policies cost more than premiums saved.",
    readingTime: "20 Mins",
    image: writingDesk,
    body: lorem,
  },
  {
    slug: "writing-budget",
    title: "Budgeting for premiums without straining cash flow",
    excerpt: "Three simple frameworks that make insurance affordable.",
    readingTime: "20 Mins",
    image: writingDesk,
    body: lorem,
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
