"use client";

import { useEffect, useRef } from "react";
import { Zap, Bot, MapPin, Film } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "One-shot, no drama",
    description: "€1,000 and everything dey set. No hidden fees, no long contracts.",
    icon: <Zap size={24} />,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80",
  },
  {
    number: "02",
    title: "24/7 AI support",
    description: "Chatbot wey dey answer your customers while you dey sleep.",
    icon: <Bot size={24} />,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
  },
  {
    number: "03",
    title: "Local SEO magic",
    description: "Google Business Profile wey go make dem find you for Rennes.",
    icon: <MapPin size={24} />,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
  },
  {
    number: "04",
    title: "Video + Web combo",
    description: "No be everybody fit do both. I fit handle your entire digital presence.",
    icon: <Film size={24} />,
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80",
  },
];

export default function WhyChooseMe() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      itemsRef.current.forEach((item) => {
        if (item) {
          item.style.opacity = "1";
          item.style.transform = "none";
        }
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemsRef.current.indexOf(entry.target as HTMLDivElement);
            setTimeout(() => {
              if (entry.target) {
                (entry.target as HTMLDivElement).style.opacity = "1";
                (entry.target as HTMLDivElement).style.transform = "translateY(0)";
              }
            }, index * 100);
          }
        });
      },
      { threshold: 0.2 }
    );

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 px-6 bg-burgundy text-cream relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/90 via-burgundy to-burgundy/90" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-racing-gold mb-3">
            Why you go choose me?
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Why Choose Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-racing-gold to-neon-amber mx-auto rounded-full" />
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.number}
              ref={(el) => { itemsRef.current[index] = el; }}
              className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
            >
              <div className="glass-card-dark rounded-2xl overflow-hidden h-full group hover:shadow-xl hover:shadow-racing-gold/10 transition-all duration-300 hover:-translate-y-2 border border-cream/10">
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={reason.image}
                    alt={reason.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 to-transparent" />
                  {/* Number overlay */}
                  <div className="absolute bottom-2 left-3">
                    <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-cream/20 group-hover:text-racing-gold/40 transition-colors">
                      {reason.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Icon */}
                  <div className="text-racing-gold mb-3 group-hover:scale-110 transition-transform">
                    {reason.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-2 group-hover:text-racing-gold transition-colors">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-cream/70 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div className="text-center mt-16">
          <p className="font-[family-name:var(--font-caveat)] text-2xl text-racing-gold">
            &ldquo;You need this. I fit deliver.&rdquo; 🔥
          </p>
        </div>
      </div>
    </section>
  );
}
