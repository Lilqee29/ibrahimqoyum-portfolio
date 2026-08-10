"use client";

import { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";

type Category = "all" | "web" | "video" | "ai" | "branding";

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, "all">;
  description: string;
  video?: string;
  image?: string;
  link?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "[PROJECT NAME]",
    category: "web",
    description: "Landing page wey convert like madness",
    image: "/illustrations/placeholder.jpg",
  },
  {
    id: 2,
    title: "[PROJECT NAME]",
    category: "video",
    description: "Brand video wey dey tell story",
    video: "/videos/placeholder.mp4",
  },
  {
    id: 3,
    title: "[PROJECT NAME]",
    category: "ai",
    description: "AI chatbot wey dey answer customers 24/7",
    image: "/illustrations/placeholder.jpg",
  },
  {
    id: 4,
    title: "[PROJECT NAME]",
    category: "branding",
    description: "Complete brand identity wey dey shine",
    image: "/illustrations/placeholder.jpg",
  },
  {
    id: 5,
    title: "[PROJECT NAME]",
    category: "web",
    description: "E-commerce site wey dey sell well well",
    image: "/illustrations/placeholder.jpg",
  },
];

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "video", label: "Video" },
  { value: "ai", label: "AI" },
  { value: "branding", label: "Branding" },
];

export default function WorksPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
            See wetin I don create
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-burgundy">
            My Works
          </h1>
        </div>

        {/* Filter bar */}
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

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] hover:-rotate-1 hover:shadow-2xl"
            >
              {/* Glass card background */}
              <div className="glass-card h-full">
                {/* Video/Image */}
                <div className="aspect-video bg-burgundy/10 rounded-lg overflow-hidden mb-4">
                  {project.video ? (
                    <video
                      className="w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-burgundy/30">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-16 h-16">
                        <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 text-xs font-medium bg-burgundy/10 text-burgundy rounded-full capitalize">
                      {project.category}
                    </span>
                    {/* Handwritten note */}
                    <span className="font-[family-name:var(--font-caveat)] text-sm text-racing-gold hidden group-hover:inline-block">
                      🔥 fastest lap
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-burgundy mb-1">
                    {project.title}
                  </h3>
                  <p className="text-deep-wine/70 text-sm">{project.description}</p>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/10 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60">
              No projects for this category yet 🔜
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
