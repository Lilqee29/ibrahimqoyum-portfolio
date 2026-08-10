"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import Button from "@/components/shared/Button";

const featuredProjects = [
  {
    id: 1,
    title: "[PROJECT NAME]",
    category: "Web Design",
    description: "Landing page wey convert like madness",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    color: "bg-burgundy",
  },
  {
    id: 2,
    title: "[PROJECT NAME]",
    category: "Video Editing",
    description: "Brand video wey dey tell story",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
    color: "bg-racing-gold",
  },
  {
    id: 3,
    title: "[PROJECT NAME]",
    category: "AI Automation",
    description: "AI chatbot wey dey answer customers 24/7",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    color: "bg-neon-amber",
  },
];

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      cardsRef.current.forEach((card) => {
        if (card) {
          card.style.opacity = "1";
          card.style.transform = "none";
        }
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
            setTimeout(() => {
              if (entry.target) {
                (entry.target as HTMLDivElement).style.opacity = "1";
                (entry.target as HTMLDivElement).style.transform = "translateX(0)";
              }
            }, index * 200);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 px-6 bg-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/95 to-cream" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-racing-gold mb-3">
            See wetin I don create
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-burgundy mb-4">
            Featured Work
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-burgundy to-racing-gold mx-auto rounded-full" />
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="opacity-0 -translate-x-8 transition-all duration-700 ease-out"
            >
              <div className="glass-card rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-burgundy/10 transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-cream/90 p-3 rounded-full">
                      <ExternalLink size={20} className="text-burgundy" />
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`${project.color} text-cream px-3 py-1 rounded-full text-xs font-medium`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-burgundy mb-2">
                    {project.title}
                  </h3>
                  <p className="text-deep-wine/60 text-sm mb-4">{project.description}</p>
                  <div className="flex items-center gap-2 text-burgundy group-hover:text-racing-gold transition-colors">
                    <span className="text-sm font-medium">View project</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center">
          <Link href="/works">
            <Button variant="secondary" size="lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
