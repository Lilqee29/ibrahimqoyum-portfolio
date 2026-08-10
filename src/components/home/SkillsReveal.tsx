"use client";

import { useEffect, useRef } from "react";
import GlassCard from "@/components/shared/GlassCard";

const skills = [
  {
    title: "Web Design",
    description: "Landing pages wey convert visitors to customers. Mobile-first, fast, beautiful.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-14 h-14">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: "text-burgundy",
    bgColor: "bg-burgundy/10",
    accentColor: "bg-burgundy",
  },
  {
    title: "Video Editing",
    description: "Content wey go make your brand shine. Reels, ads, brand stories.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-14 h-14">
        <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: "text-racing-gold",
    bgColor: "bg-racing-gold/10",
    accentColor: "bg-racing-gold",
  },
  {
    title: "AI Automation",
    description: "Chatbots and systems wey dey work while you sleep. 24/7 customer support.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-14 h-14">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: "text-neon-amber",
    bgColor: "bg-neon-amber/10",
    accentColor: "bg-neon-amber",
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
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-burgundy/20" />
      </div>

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
              <div className="glass-card rounded-2xl p-8 h-full group hover:shadow-xl hover:shadow-burgundy/10 transition-all duration-300 hover:-translate-y-2">
                {/* Icon */}
                <div className={`${skill.bgColor} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className={skill.color}>{skill.icon}</span>
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-3">
                  {skill.title}
                </h3>

                {/* Description */}
                <p className="text-deep-wine/70 leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Accent line */}
                <div className={`${skill.accentColor} h-1 w-12 rounded-full group-hover:w-full transition-all duration-300`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="font-[family-name:var(--font-caveat)] text-lg text-burgundy/60">
            Want to see these skills in action? 👇
          </p>
        </div>
      </div>
    </section>
  );
}
