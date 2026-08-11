"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import Button from "@/components/shared/Button";

const projects = [
  {
    id: 1, title: "[PROJECT NAME]", category: "Web Design",
    description: "Landing page wey convert like madness",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    id: 2, title: "[PROJECT NAME]", category: "Video Editing",
    description: "Brand video wey dey tell story",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
  },
  {
    id: 3, title: "[PROJECT NAME]", category: "AI Automation",
    description: "AI chatbot wey dey answer customers 24/7",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
  },
];

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      cardsRef.current.forEach((card) => {
        if (card) { card.style.opacity = "1"; card.style.transform = "none"; }
      });
      return;
    }

    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        cardsRef.current.forEach((card, index) => {
          if (card) {
            gsap.fromTo(card,
              { opacity: 0, x: -60 },
              { opacity: 1, x: 0, duration: 0.8, delay: index * 0.2, ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 85%", once: true } }
            );
          }
        });
      });
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">See wetin I don create</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-cream mb-6">Featured Work</h2>
          <div className="luxury-divider max-w-xs mx-auto">
            <span className="text-gold text-2xl">&#9670;</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div key={project.id} ref={(el) => { cardsRef.current[index] = el; }} className="opacity-0">
              <div className="glass-dark rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 h-full border border-gold/10">
                <div className="aspect-video relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="glass-dark p-3 rounded-full"><ExternalLink size={20} className="text-gold" /></div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="glass-dark text-gold px-3 py-1 rounded-full text-xs font-medium">{project.category}</span>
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

        <div className="text-center">
          <Link href="/works"><Button variant="outline" size="lg">View All Projects</Button></Link>
        </div>
      </div>
    </section>
  );
}
