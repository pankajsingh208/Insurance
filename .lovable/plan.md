## Goal
Build the full "insureit" multi-page site matching the six provided mockups (Home, Menu mega-dropdown, Insurance Details, Contact Us, Blog listing, Blog details), with shared reusable components, semantic design tokens, and full navigation linking every page.

## Design system (`src/styles.css`)
Match mockups: deep indigo navy primary, soft lavender pill nav + section backgrounds, light cards on light grey, vibrant violet CTAs.
- Tokens (oklch): `--primary` (deep indigo ~#1a1a5e), `--primary-foreground`, `--accent` (violet CTA), `--lavender-soft` (nav pill + section bands), `--surface` (off-white), `--muted` card grey, `--success` green, `--warning` amber, `--star` yellow.
- Radii: large pill for nav, `--radius-lg` for cards, full radius for category icon tiles.
- Shadows: soft elevation for cards, stronger for hero/CTA banner.
- Typography: Inter for body, semi-bold for section titles. No hardcoded colors anywhere in components.

## Reusable components (`src/components/`)
Shared across all pages:
- `layout/Header.tsx` — logo + centered lavender pill nav (Services dropdown, Plan, About us) + "Talk to Expert" CTA. Services opens the **mega menu** (`MegaMenu.tsx`) shown in Menu.png: left column of categories, right column of subcategories that swap on hover.
- `layout/Footer.tsx` — logo + blurb + socials, Quick Links (Home, About us, Contact Us, Service, Contact Us, Blogs), Contact US block (phone, email, hours, address) on lavender background.
- `layout/SiteLayout.tsx` — Header + `<Outlet />` + Footer, used via pathless layout route `_site.tsx`.
- `common/Container.tsx`, `common/SectionHeading.tsx`, `common/TalkToExpertButton.tsx`, `common/CtaBanner.tsx` ("Secure Your Family's Future Today" band, reused on home + detail + contact pages), `common/PartnersStrip.tsx` (reused), `common/FaqSection.tsx` (reused on home + detail), `common/InquiryForm.tsx` (full inquiry form used on Contact page; compact "Request a Free Consultation" variant used on Insurance Details).
- `cards/PlanCard.tsx`, `cards/RecommendedPlanCard.tsx` (with BESTSELLER/New Fund Offer badge), `cards/TestimonialCard.tsx`, `cards/BlogCard.tsx`, `cards/FeaturedBlogCard.tsx`, `cards/CategoryIconTile.tsx`.
- `home/HeroSection.tsx`, `home/RecommendedPlans.tsx`, `home/InsurancePlansTabs.tsx`, `home/WhyUs.tsx`, `home/Benefits.tsx`, `home/Testimonials.tsx`.
- `insurance/InsuranceDetailHero.tsx`, `insurance/KeyPointsRow.tsx`, `insurance/RichArticle.tsx`.
- `blog/BlogGrid.tsx`, `blog/Pagination.tsx`, `blog/RelatedPosts.tsx`.
- Centralized data in `src/data/` (`categories.ts`, `plans.ts`, `faqs.ts`, `testimonials.ts`, `partners.ts`, `blogs.ts`, `navigation.ts`) so every page reads from the same source.

## Routes (TanStack file-based, all under pathless `_site` layout)
- `_site.tsx` — renders SiteLayout/`<Outlet />`.
- `_site.index.tsx` → `/` — full homepage from home.png.
- `_site.services.$category.tsx` → `/services/:category` — Insurance Details page (Insurance_details.png) generated for each category (motor, car, health, life, term, investment, business). Reuses Hero with inline consultation form, KeyPointsRow (3 check tiles), RichArticle (key factors + benefits), PartnersStrip, FaqSection, CtaBanner.
- `_site.plans.tsx` → `/plans` — listing of all plans using PlanCard grid + CategoryTabs.
- `_site.about.tsx` → `/about` — short about page (story, stats, mission) since nav links to it.
- `_site.contact.tsx` → `/contact` — Support & Assistance page (Contact_Us.png): left intro + enquiry blocks, right Inquiry Form. Wired to "Talk to Expert" button everywhere.
- `_site.blog.tsx` → `/blog` — Blog listing (Blog_Page.png): "Your Insurance Knowledge Hub" header, 2 featured cards, Articles & Insights grid (3-col), pagination.
- `_site.blog.$slug.tsx` → `/blog/:slug` — Blog details (Blog_details.png): title, reading time, hero image, body, second image + body, "Related Post" 3-card strip.

Every route sets its own `head()` (title/description/og:title/og:description/og:url, canonical on leaves). No og:image in `__root.tsx`.

## Navigation wiring
- Services mega-menu: each subcategory links to `/services/:category` via typed `<Link to="/services/$category" params={{ category }}>`.
- "Plan" → `/plans`. "About us" → `/about`. "Talk to Expert" → `/contact`. Footer Quick Links: Home, About us, Contact Us, Service (→ `/services/motor`), Blogs (→ `/blog`).
- Blog cards → `/blog/$slug`. Recommended/Plan cards "Get Free Quote" → `/contact`. CTA "Talk to Advisor" → `/contact`. Hero "Get Start" → `/contact`.

## Content
Realistic insurance copy (not lorem) for headings and FAQs so the site reads naturally; PDF/mockup structure and visual hierarchy preserved exactly. Blog/article body uses neutral filler paragraphs matching mockup length.

## Images
- Hero motor card, partner logos, blog photos: use existing partner logos from the PDF where shown; placeholder photos via Unsplash-style royalty-free URLs in `src/data/blogs.ts` (no image-gen needed for this pass).
- Logo "insureit" recreated as inline SVG component (`components/brand/Logo.tsx`) to match mockup.

## Technical notes
- All colors via semantic tokens; no inline hex.
- Forms are visual only; submit shows `sonner` toast.
- shadcn `Accordion`, `Tabs`, `Button`, `Card`, `Input`, `Select`, `NavigationMenu` restyled with tokens.
- Per-route SEO; `og:type: website` at root, `article` on blog detail.
- Mobile responsive: nav collapses to sheet, grids reflow to 1/2 cols.