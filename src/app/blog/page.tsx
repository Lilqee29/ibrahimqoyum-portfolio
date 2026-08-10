"use client";

import { useState } from "react";
import Link from "next/link";
import GlassCard from "@/components/shared/GlassCard";

type Category = "all" | "tech" | "video" | "business" | "random";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<Category, "all">;
  date: string;
  readTime: string;
  pinned?: boolean;
  image?: string;
}

const posts: BlogPost[] = [
  {
    slug: "how-i-built-this-portfolio",
    title: "How I Built This Portfolio",
    excerpt: "So basically I wan build something wey no be template...",
    category: "tech",
    date: "2026-08-10",
    readTime: "3 min read",
    pinned: true,
  },
  {
    slug: "ai-tools-that-changed-my-life",
    title: "AI Tools That Changed My Life",
    excerpt: "These tools dey make my work faster pass lightening ⚡",
    category: "tech",
    date: "2026-08-05",
    readTime: "5 min read",
  },
  {
    slug: "why-i-chose-burgundy",
    title: "Why I Chose Burgundy",
    excerpt: "The color story behind my brand 🔴",
    category: "random",
    date: "2026-07-28",
    readTime: "2 min read",
  },
  {
    slug: "video-editing-tips",
    title: "Video Editing Tips for Beginners",
    excerpt: "If you wan start video editing, start here 🎬",
    category: "video",
    date: "2026-07-20",
    readTime: "4 min read",
  },
  {
    slug: "how-to-get-first-client",
    title: "How I Got My First Client",
    excerpt: "The journey no easy, but I go share wetin work for me 💼",
    category: "business",
    date: "2026-07-15",
    readTime: "6 min read",
  },
];

const categories: { value: Category; label: string; color: string }[] = [
  { value: "all", label: "All", color: "bg-burgundy" },
  { value: "tech", label: "Tech", color: "bg-neon-amber" },
  { value: "video", label: "Video", color: "bg-racing-gold" },
  { value: "business", label: "Business", color: "bg-soft-rose" },
  { value: "random", label: "Random", color: "bg-burgundy/50" },
];

const reactions = [
  { emoji: "🔥", label: "dey make sense", count: 0 },
  { emoji: "💡", label: "I learn something", count: 0 },
  { emoji: "🤝", label: "I go try am", count: 0 },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [postReactions, setPostReactions] = useState<Record<string, number[]>>({});

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const pinnedPost = posts.find((p) => p.pinned);

  const handleReaction = (slug: string, reactionIndex: number) => {
    setPostReactions((prev) => {
      const current = prev[slug] || [0, 0, 0];
      const newCurrent = [...current];
      newCurrent[reactionIndex] = (newCurrent[reactionIndex] || 0) + 1;
      return { ...prev, [slug]: newCurrent };
    });
  };

  return (
    <main className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header - About me doubles as blog header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
            Wetin dey happen in my brain
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-burgundy mb-4">
            My Journal
          </h1>
          <p className="text-lg text-deep-wine/70 max-w-2xl mx-auto">
            Thoughts, stories, and lessons from my journey as a digital craftsman.
            Sometimes in English, sometimes in Pidgin, always real.
          </p>
        </div>

        {/* Pinned post */}
        {pinnedPost && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 text-xs font-medium bg-racing-gold/20 text-burgundy rounded-full">
                📌 Pinned
              </span>
            </div>
            <Link href={`/blog/${pinnedPost.slug}`}>
              <GlassCard className="hover:scale-[1.01] transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="aspect-video md:w-1/3 bg-burgundy/10 rounded-lg flex items-center justify-center">
                    <span className="text-burgundy/30">Cover Image</span>
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 text-xs font-medium bg-neon-amber/20 text-burgundy rounded-full capitalize">
                        {pinnedPost.category}
                      </span>
                      <span className="text-sm text-deep-wine/50">{pinnedPost.readTime}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-2">
                      {pinnedPost.title}
                    </h2>
                    <p className="text-deep-wine/70">{pinnedPost.excerpt}</p>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </div>
        )}

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`
                px-6 py-2 rounded-full font-medium transition-all duration-200
                ${
                  activeCategory === cat.value
                    ? "bg-burgundy text-cream"
                    : "bg-cream border border-burgundy/20 text-burgundy hover:bg-burgundy/10"
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Blog posts grid - Mood board style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts
            .filter((p) => !p.pinned)
            .map((post) => (
              <article key={post.slug} className="group">
                <GlassCard className="h-full flex flex-col">
                  {/* Cover image */}
                  <Link href={`/blog/${post.slug}`}>
                    <div className="aspect-video bg-burgundy/10 rounded-lg mb-4 overflow-hidden">
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-burgundy/30">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12">
                            <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-3 py-1 text-xs font-medium text-cream rounded-full capitalize ${
                          categories.find((c) => c.value === post.category)?.color || "bg-burgundy"
                        }`}
                      >
                        {post.category}
                      </span>
                      <span className="text-sm text-deep-wine/50">{post.readTime}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-burgundy mb-2 hover:text-neon-amber transition-colors">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-deep-wine/70 text-sm mb-4">{post.excerpt}</p>
                  </div>

                  {/* Reactions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-burgundy/10">
                    {reactions.map((reaction, index) => (
                      <button
                        key={reaction.emoji}
                        onClick={() => handleReaction(post.slug, index)}
                        className="flex items-center gap-1 text-sm text-deep-wine/50 hover:text-burgundy transition-colors"
                        title={reaction.label}
                      >
                        <span>{reaction.emoji}</span>
                        <span className="text-xs">
                          {postReactions[post.slug]?.[index] || 0}
                        </span>
                      </button>
                    ))}

                    {/* Share */}
                    <button className="ml-auto text-deep-wine/30 hover:text-burgundy transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </GlassCard>
              </article>
            ))}
        </div>

        {/* Contact section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
              Want to work together?
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-burgundy">
              Let&apos;s Talk
            </h2>
          </div>

          <GlassCard className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-burgundy mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-burgundy/20 bg-cream/50 text-deep-wine placeholder-deep-wine/30 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy transition-all"
                  placeholder="What's your name?"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-burgundy mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-burgundy/20 bg-cream/50 text-deep-wine placeholder-deep-wine/30 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-burgundy mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-burgundy/20 bg-cream/50 text-deep-wine placeholder-deep-wine/30 focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy transition-all resize-none"
                  placeholder="Wetin you wan talk about?"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-burgundy text-cream font-medium rounded-lg hover:bg-neon-amber hover:scale-[1.02] hover:shadow-lg hover:shadow-neon-amber/20 transition-all duration-200"
              >
                Send Message
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
