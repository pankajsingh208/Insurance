import { createFileRoute, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { blogPosts } from "@/data/blogs";

export const Route = createFileRoute("/_site/blog")({
  head: () => ({
    meta: [
      { title: "Insurance Knowledge Hub — insureit" },
      { name: "description", content: "Insights, updates, and business resources from insureit." },
      { property: "og:title", content: "Insurance Knowledge Hub — insureit" },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const featured = blogPosts.filter((p) => p.featured);
  const rest = blogPosts.filter((p) => !p.featured);

  return (
    <Container className="py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-primary">Your Insurance Knowledge Hub</h1>
      <p className="mt-1 text-sm text-muted-foreground">Insights, Updates, & Business Resources</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {featured.map((p) => (
          <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group">
            <div className="overflow-hidden rounded-xl">
              <img src={p.image} alt={p.title} className="aspect-[16/9] w-full object-cover transition group-hover:scale-105" loading="lazy" />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Reading Time: {p.readingTime}</p>
            <h2 className="mt-1 font-semibold text-primary text-lg group-hover:text-accent">{p.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{p.excerpt}</p>
          </Link>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-lg font-bold text-primary">Articles and Insights</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group">
              <div className="overflow-hidden rounded-lg">
                <img src={p.image} alt={p.title} className="aspect-[16/10] w-full object-cover transition group-hover:scale-105" loading="lazy" />
              </div>
              <p className="mt-3 text-[11px] text-muted-foreground">Reading Time: {p.readingTime}</p>
              <p className="mt-1 text-sm font-medium text-foreground group-hover:text-accent">{p.title}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Static pagination visual */}
      <div className="mt-10 flex justify-center gap-1.5 text-sm">
        <button className="h-8 w-8 rounded-full hover:bg-lavender">‹</button>
        <button className="h-8 w-8 rounded-full hover:bg-lavender">1</button>
        <button className="h-8 w-8 rounded-full bg-accent text-accent-foreground">2</button>
        <button className="h-8 w-8 rounded-full hover:bg-lavender">3</button>
        <button className="h-8 w-8 rounded-full hover:bg-lavender">4</button>
        <button className="h-8 w-8 rounded-full hover:bg-lavender">›</button>
      </div>
    </Container>
  );
}
