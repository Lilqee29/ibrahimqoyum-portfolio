"use client";

import { useEffect, useRef } from "react";
import { Globe, Video, Brain, ArrowRight } from "lucide-react";

const skills = [
  {
    title: "Web Design",
    description: "Landing pages wey convert visitors to customers. Mobile-first, fast, beautiful.",
    icon: <Globe size={28} />,
    color: "text-burgundy",
    bgColor: "bg-burgundy/10",
    accentColor: "bg-burgundy",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80",
  },
  {
    title: "Video Editing",
    description: "Content wey go make your brand shine. Reels, ads, brand stories.",
    icon: <Video size={28} />,
    color: "text-racing-gold",
    bgColor: "bg-racing-gold/10",
    accentColor: "bg-racing-gold",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80",
  },
  {
    title: "AI Automation",
    description: "Chatbots and systems wey dey work while you sleep. 24/7 customer support.",
    icon: <Brain size={28} />,
    color: "text-neon-amber",
    bgColor: "bg-neon-amber/10",
    accentColor: "bg-neon-amber",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
  },
];

export default function SkillsReveal() {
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
                (entry.target as HTMLDivElement).style.transform = "translateY(0) scale(1)";
              }
            }, index * 150);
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
    <section ref={sectionRef} className="py-28 px-6 bg-off-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-racing-gold mb-3">
            Wetin I sabi do
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-burgundy mb-4">
            My Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-burgundy to-racing-gold mx-auto rounded-full" />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="opacity-0 translate-y-8 scale-95 transition-all duration-700 ease-out"
            >
              <div className="glass-card rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-burgundy/10 transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={skill.image}
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent" />
                  {/* Icon overlay */}
                  <div className={`absolute top-4 right-4 ${skill.bgColor} w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm`}>
                    <span className={skill.color}>{skill.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-3">
                    {skill.title}
                  </h3>
                  <p className="text-deep-wine/70 leading-relaxed mb-4">
                    {skill.description}
                  </p>
                  <div className="flex items-center gap-2 text-burgundy group-hover:text-racing-gold transition-colors">
                    <span className="text-sm font-medium">Learn more</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
