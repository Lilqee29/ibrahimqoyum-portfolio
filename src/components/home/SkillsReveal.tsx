"use client";

import { useEffect, useRef } from "react";
import { Globe, Video, Brain, ArrowRight } from "lucide-react";

const skills = [
  {
    title: "Web Design",
    description: "Landing pages wey convert visitors to customers. Mobile-first, fast, beautiful.",
    icon: "Globe",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80",
  },
  {
    title: "Video Editing",
    description: "Content wey go make your brand shine. Reels, ads, brand stories.",
    icon: "Video",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80",
  },
  {
    title: "AI Automation",
    description: "Chatbots and systems wey dey work while you sleep. 24/7 customer support.",
    icon: "Brain",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={24} />,
  Video: <Video size={24} />,
  Brain: <Brain size={24} />,
};

export default function SkillsReveal() {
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
              { opacity: 0, y: 60, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: index * 0.15, ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 85%", once: true } }
            );
          }
        });
      });
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-cream relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">Wetin I sabi do</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-navy mb-6">My Skills</h2>
          <div className="luxury-divider max-w-xs mx-auto">
            <span className="text-gold text-2xl">&#9670;</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div key={skill.title} ref={(el) => { cardsRef.current[index] = el; }} className="opacity-0">
              <div className="glass rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 h-full border border-gold/20">
                <div className="aspect-video relative overflow-hidden">
                  <img src={skill.image} alt={skill.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                  <div className="absolute top-4 right-4 glass-dark w-12 h-12 rounded-xl flex items-center justify-center text-gold">
                    {iconMap[skill.icon]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy mb-3">{skill.title}</h3>
                  <p className="text-text-secondary leading-relaxed mb-4">{skill.description}</p>
                  <div className="flex items-center gap-2 text-gold group-hover:gap-3 transition-all duration-300">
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
