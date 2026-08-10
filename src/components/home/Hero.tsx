"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, Play, Sparkles, Zap } from "lucide-react";
import Button from "@/components/shared/Button";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      [nameRef, taglineRef, subtitleRef, ctaRef, decorRef].forEach((ref) => {
        if (ref.current) {
          ref.current.style.opacity = "1";
          ref.current.style.transform = "none";
        }
      });
      return;
    }

    import("gsap").then(({ gsap }) => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      gsap.set([nameRef.current, taglineRef.current, subtitleRef.current, ctaRef.current, decorRef.current], {
        opacity: 0,
        y: 40,
      });

      tl.to(decorRef.current, { opacity: 1, y: 0, duration: 1 })
        .to(nameRef.current, { opacity: 1, y: 0, duration: 1.2 }, "-=0.6")
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3");

      gsap.to(decorRef.current, {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      {/* F1 Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/90 to-cream" />
      </div>

      {/* Decorations */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none z-10">
        {/* Racing stripes */}
        <div className="absolute top-0 left-[15%] w-px h-32 bg-gradient-to-b from-transparent via-burgundy/20 to-transparent" />
        <div className="absolute top-0 right-[15%] w-px h-32 bg-gradient-to-b from-transparent via-burgundy/20 to-transparent" />
        
        {/* F1 car silhouette hint */}
        <div className="absolute bottom-20 right-10 opacity-5">
          <svg viewBox="0 0 200 60" fill="currentColor" className="w-64 text-burgundy">
            <path d="M10 45 Q20 20 50 18 L80 15 Q100 12 120 15 L150 18 Q180 20 190 30 L195 35 Q198 40 195 42 L185 44 Q170 46 160 45 L140 43 Q120 42 100 42 Q80 42 60 43 L40 45 Q25 46 15 44 L10 42 Q8 40 10 45Z M30 40 A8 8 0 1 1 30 40.01Z M170 38 A8 8 0 1 1 170 38.01Z"/>
          </svg>
        </div>

        {/* Floating elements */}
        <div className="absolute top-32 left-10 text-burgundy/10">
          <Sparkles size={40} />
        </div>
        <div className="absolute bottom-40 left-20 text-racing-gold/10">
          <Zap size={32} />
        </div>
        <div className="absolute top-40 right-20 text-neon-amber/10">
          <Play size={36} />
        </div>

        {/* Grid dots */}
        <div className="absolute top-24 right-16 grid grid-cols-4 gap-3 opacity-15">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-burgundy rounded-full" />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center">
        {/* Handwritten intro */}
        <p
          ref={taglineRef}
          className="font-[family-name:var(--font-caveat)] text-2xl text-burgundy/70 mb-6"
        >
          Hey, how you dey? 👋
        </p>

        {/* Main name */}
        <h1
          ref={nameRef}
          className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-[0.9] tracking-tight"
        >
          <span className="text-gradient">IBRAHIM</span>
          <br />
          <span className="text-deep-wine">QOYUM</span>
        </h1>

        {/* Tagline */}
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-deep-wine/80 mb-6 max-w-2xl mx-auto leading-relaxed"
        >
          I dey build digital things wey actually work.
        </p>

        {/* Skills with icons */}
        <div ref={ctaRef} className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Web Design", icon: <Sparkles size={16} />, color: "bg-burgundy" },
              { label: "Video Editing", icon: <Play size={16} />, color: "bg-racing-gold" },
              { label: "AI Automation", icon: <Zap size={16} />, color: "bg-neon-amber" },
            ].map((skill) => (
              <span
                key={skill.label}
                className={`${skill.color} text-cream px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2`}
              >
                {skill.icon}
                {skill.label}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/works">
              <Button size="lg" className="min-w-[220px]">
                See Wetin I Don Create
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary" size="lg" className="min-w-[220px]">
                You Need This
              </Button>
            </Link>
          </div>

          {/* Handwritten note */}
          <p className="font-[family-name:var(--font-caveat)] text-lg text-racing-gold animate-float">
            * Web • Video • AI • All in one place
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-20">
        <span className="font-[family-name:var(--font-caveat)] text-sm text-burgundy/50">
          Scroll down
        </span>
        <ArrowDown size={20} className="text-burgundy/50" />
      </div>
    </section>
  );
}
