"use client";

import { useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";

type Category = "all" | "web" | "video" | "ai" | "branding";

const projects = [
  { id: 1, title: "[PROJECT NAME]", category: "web" as const, description: "Landing page wey convert like madness", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
  { id: 2, title: "[PROJECT NAME]", category: "video" as const, description: "Brand video wey dey tell story", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80" },
  { id: 3, title: "[PROJECT NAME]", category: "ai" as const, description: "AI chatbot wey dey answer customers 24/7", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80" },
  { id: 4, title: "[PROJECT NAME]", category: "branding" as const, description: "Complete brand identity wey dey shine", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80" },
  { id: 5, title: "[PROJECT NAME]", category: "web" as const, description: "E-commerce site wey dey sell well well", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
];

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All" }, { value: "web", label: "Web" },
  { value: "video", label: "Video" }, { value: "ai", label: "AI" }, { value: "branding", label: "Branding" },
];

export default function WorksPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const filtered = activeCategory === "all" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen py-24 px-6 bg-navy">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">See wetin I don create</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-cream mb-6">My Works</h1>
          <div className="luxury-divider max-w-xs mx-auto"><span className="text-gold text-2xl">&#9670;</span></div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button key={cat.value} onClick={() => setActiveCategory(cat.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${activeCategory === cat.value ? "bg-gradient-to-r from-gold to-gold-light text-navy" : "glass-dark text-cream/70 hover:text-gold hover:bg-gold/10"}`}>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <div key={project.id} className="group">
              <div className="glass-dark rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 border border-gold/10">
                <div className="aspect-video relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="glass-dark p-3 rounded-full"><ExternalLink size={20} className="text-gold" /></div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="glass-dark text-gold px-3 py-1 rounded-full text-xs font-medium capitalize">{project.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-2">{project.title}</h3>
                  <p className="text-cream/60 text-sm mb-4">{project.description}</p>
                  <div className="flex items-center gap-2 text-gold group-hover:gap-3 transition-all duration-300">
                    <span className="text-sm font-medium">View project</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-gold/60">No projects for this category yet</p>
          </div>
        )}
      </div>
    </main>
  );
}
