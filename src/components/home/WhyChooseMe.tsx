"use client";

import { useEffect, useRef } from "react";

const reasons = [
  {
    number: "01",
    title: "One-shot, no drama",
    description: "€1,000 and everything dey set. No hidden fees, no long contracts.",
    icon: "⚡",
  },
  {
    number: "02",
    title: "24/7 AI support",
    description: "Chatbot wey dey answer your customers while you dey sleep.",
    icon: "🤖",
  },
  {
    number: "03",
    title: "Local SEO magic",
    description: "Google Business Profile wey go make dem find you for Rennes.",
    icon: "📍",
  },
  {
    number: "04",
    title: "Video + Web combo",
    description: "No be everybody fit do both. I fit handle your entire digital presence.",
    icon: "🎬",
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
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-racing-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cream/5 rounded-full blur-3xl" />
        {/* Racing stripes */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-cream/5" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-cream/5" />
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
              <div className="glass-card-dark rounded-2xl p-6 h-full group hover:shadow-xl hover:shadow-racing-gold/10 transition-all duration-300 hover:-translate-y-2 border border-cream/10">
                {/* Number */}
                <span className="font-[family-name:var(--font-playfair)] text-5xl font-bold text-cream/10 group-hover:text-racing-gold/30 transition-colors">
                  {reason.number}
                </span>

                {/* Icon */}
                <div className="text-4xl mb-4">{reason.icon}</div>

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
          ))}
        </div>

        {/* Bottom quote */}
        <div className="text-center mt-16">
          <p className="font-[family-name:var(--font-caveat)] text-2xl text-racing-gold">
            "You need this. I fit deliver." 🔥
          </p>
        </div>
      </div>
    </section>
  );
}
