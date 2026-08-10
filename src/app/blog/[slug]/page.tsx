import Link from "next/link";
import GlassCard from "@/components/shared/GlassCard";

// This would normally fetch from a CMS or markdown files
// For now, using placeholder data
const getPost = (slug: string) => {
  const posts: Record<string, { title: string; date: string; category: string; content: string }> = {
    "how-i-built-this-portfolio": {
      title: "How I Built This Portfolio",
      date: "2026-08-10",
      category: "tech",
      content: `
# How I Built This Portfolio

So basically I wan build something wey no be template. Something wey dey show who I be and wetin I fit do.

## The Concept

I call am "Pit Lane" — a motorsport-inspired digital garage. The idea be say every racing reference dey reinforce speed and precision, which na how I work.

## The Stack

- **Next.js** — because I want fast, React-based, and easy to deploy
- **Tailwind CSS** — for styling, because I no wan write CSS from scratch
- **GSAP** — for animations, because I want things wey move well well
- **Lenis** — for smooth scroll, because janky scroll na no-no

## The Colors

I choose burgundy and cream because:
- No black (too generic)
- Warm colors = premium feel
- Racing gold for accents = "winner" energy

## The Voice

I write everything in my voice — English, French, Pidgin mix. No corporate copy. Just Ibrahim talking.

## What I Learn

Building your own portfolio na different ball game from building for clients. You dey judge yourself, and e no easy. But I push through, and here we are.

---

*Thanks for reading. If you wan build something like this, hit me up.* 🤝
      `,
    },
  };

  return posts[slug] || null;
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return (
      <main className="min-h-screen py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-burgundy mb-4">
            Post No Dey
          </h1>
          <p className="text-deep-wine/70 mb-8">
            This blog post no dey exist yet. 🔜
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-burgundy hover:text-neon-amber transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-24 px-6">
      <article className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-burgundy hover:text-neon-amber transition-colors mb-8"
        >
          ← Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 text-xs font-medium bg-neon-amber/20 text-burgundy rounded-full capitalize">
              {post.category}
            </span>
            <span className="text-sm text-deep-wine/50">{post.date}</span>
          </div>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-burgundy mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-deep-wine/50">
            <span>By Ibrahim Qoyum</span>
            <span>•</span>
            <span>3 min read</span>
          </div>
        </header>

        {/* Content */}
        <GlassCard>
          <div className="prose prose-lg max-w-none">
            {post.content.split("\n").map((line, index) => {
              if (line.startsWith("# ")) {
                return (
                  <h1 key={index} className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-burgundy mb-4 mt-8">
                    {line.replace("# ", "")}
                  </h1>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <h2 key={index} className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-3 mt-6">
                    {line.replace("## ", "")}
                  </h2>
                );
              }
              if (line.startsWith("- ")) {
                return (
                  <li key={index} className="text-deep-wine/80 ml-4 mb-2">
                    {line.replace("- ", "")}
                  </li>
                );
              }
              if (line.startsWith("---")) {
                return <hr key={index} className="my-8 border-burgundy/20" />;
              }
              if (line.startsWith("*") && line.endsWith("*")) {
                return (
                  <p key={index} className="text-deep-wine/60 italic mt-4">
                    {line.replace(/\*/g, "")}
                  </p>
                );
              }
              if (line.trim() === "") {
                return <br key={index} />;
              }
              return (
                <p key={index} className="text-deep-wine/80 mb-4">
                  {line}
                </p>
              );
            })}
          </div>
        </GlassCard>

        {/* Reactions */}
        <div className="mt-8">
          <GlassCard>
            <p className="text-center text-deep-wine/60 mb-4">
              This post dey make sense?
            </p>
            <div className="flex justify-center gap-6">
              <button className="flex flex-col items-center gap-1 text-2xl hover:scale-110 transition-transform">
                <span>🔥</span>
                <span className="text-xs text-deep-wine/50">dey make sense</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-2xl hover:scale-110 transition-transform">
                <span>💡</span>
                <span className="text-xs text-deep-wine/50">I learn something</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-2xl hover:scale-110 transition-transform">
                <span>🤝</span>
                <span className="text-xs text-deep-wine/50">I go try am</span>
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Share */}
        <div className="mt-8 text-center">
          <p className="text-deep-wine/50 mb-4">Share this post</p>
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-lg hover:bg-burgundy/20 transition-colors">
              Twitter
            </button>
            <button className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-lg hover:bg-burgundy/20 transition-colors">
              LinkedIn
            </button>
            <button className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-lg hover:bg-burgundy/20 transition-colors">
              WhatsApp
            </button>
          </div>
        </div>
      </article>
    </main>
  );
}
