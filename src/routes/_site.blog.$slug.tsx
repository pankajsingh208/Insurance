import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { blogPosts, getPost } from "@/data/blogs";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";

export const Route = createFileRoute("/_site/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Article"} — insureit` },
      { name: "description", content: loaderData?.excerpt ?? "" },
      { property: "og:title", content: loaderData?.title ?? "" },
      { property: "og:description", content: loaderData?.excerpt ?? "" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: loaderData?.image ?? "" },
      { property: "og:url", content: `/blog/${params.slug}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: loaderData?.title ?? "" },
      { name: "twitter:description", content: loaderData?.excerpt ?? "" },
      { name: "twitter:image", content: loaderData?.image ?? "" },
    ],
    links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: loaderData?.title,
          description: loaderData?.excerpt,
          image: loaderData?.image,
          author: { "@type": "Organization", name: "insureit" },
          publisher: {
            "@type": "Organization",
            name: "insureit",
            logo: { "@type": "ImageObject", url: "/favicon.png" },
          },
        }),
      },
    ],
  }),
  component: BlogDetail,
});

function BlogDetail() {
  const post = Route.useLoaderData();
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Container className="py-10 max-w-3xl animate-fade-in-up">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition story-link"
        >
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        <p className="mt-6 text-xs uppercase tracking-wider text-accent font-semibold">
          Insights, Updates & Business Resources
        </p>
        <h1 className="mt-3 text-3xl md:text-4xl font-bold text-primary leading-tight">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-accent" /> Updated recently
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" /> {post.readingTime}
          </span>
          <button
            className="flex items-center gap-1.5 hover:text-accent transition"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: post.title, url: window.location.href }).catch(() => {});
              } else {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
          >
            <Share2 className="h-4 w-4 text-accent" /> Share
          </button>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="mt-8 w-full rounded-2xl aspect-[16/9] object-cover shadow-[var(--shadow-card)]"
        />

        <div className="mt-8 prose-content space-y-5 text-base leading-relaxed text-foreground">
          <p className="text-lg text-muted-foreground italic">{post.excerpt}</p>
          {post.body.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-lavender p-6">
          <h3 className="text-lg font-semibold text-primary">Key takeaways</h3>
          <ul className="mt-3 space-y-2 text-sm text-foreground list-disc pl-5">
            <li>Compare three insurers before locking in a policy.</li>
            <li>Always read exclusions, sub-limits and the claim-settlement ratio.</li>
            <li>Use add-ons judiciously — they should match real risk, not fear.</li>
            <li>An annual review keeps your cover aligned with life changes.</li>
          </ul>
        </div>
      </Container>

      <section className="bg-lavender-soft py-14">
        <Container>
          <h2 className="text-2xl font-bold text-primary text-center">Related articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group block rounded-xl overflow-hidden bg-card shadow-[var(--shadow-card)] hover-lift"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-muted-foreground">Reading Time: {p.readingTime}</p>
                  <p className="mt-1 text-sm font-semibold text-primary group-hover:text-accent transition">
                    {p.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
