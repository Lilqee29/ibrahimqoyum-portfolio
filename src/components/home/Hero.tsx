"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, Sparkles, Play, Zap } from "lucide-react";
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
        y: 50,
      });

      tl.to(decorRef.current, { opacity: 1, y: 0, duration: 1.2 })
        .to(nameRef.current, { opacity: 1, y: 0, duration: 1.4 }, "-=0.8")
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.3");

      // Floating gold accent
      gsap.to(decorRef.current, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden bg-navy"
    >
      {/* Background with F1 image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/80 to-navy" />
      </div>

      {/* Decorative elements */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none z-10">
        {/* Gold accent lines */}
        <div className="absolute top-0 left-[20%] w-px h-40 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
        <div className="absolute top-0 right-[20%] w-px h-40 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(201, 168, 76, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(201, 168, 76, 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Floating gold particles */}
        <div className="absolute top-32 left-16 w-2 h-2 bg-gold/30 rounded-full animate-float" />
        <div className="absolute top-48 right-24 w-1.5 h-1.5 bg-gold/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-32 w-1 h-1 bg-gold/40 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto text-center">
        {/* Handwritten intro */}
        <p
          ref={taglineRef}
          className="font-[family-name:var(--font-caveat)] text-2xl text-gold/80 mb-6"
        >
          Hey, how you dey? 👋
        </p>

        {/* Main name */}
        <h1
          ref={nameRef}
          className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-[0.9] tracking-tight"
        >
          <span className="text-gradient-gold">IBRAHIM</span>
          <br />
          <span className="text-cream">QOYUM</span>
        </h1>

        {/* Tagline */}
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-cream/80 mb-8 max-w-2xl mx-auto leading-relaxed font-light"
        >
          I dey build digital things wey actually work.
        </p>

        {/* Skills badges */}
        <div ref={ctaRef} className="flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Web Design", icon: <Sparkles size={16} /> },
              { label: "Video Editing", icon: <Play size={16} /> },
              { label: "AI Automation", icon: <Zap size={16} /> },
            ].map((skill) => (
              <span
                key={skill.label}
                className="glass-dark text-cream/90 px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gold/20 hover:text-gold transition-all duration-300 cursor-default"
              >
                {skill.icon}
                {skill.label}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/works">
              <Button size="lg" variant="gold" className="min-w-[240px]">
                See Wetin I Don Create
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline-light" size="lg" className="min-w-[240px]">
                You Need This
              </Button>
            </Link>
          </div>

          {/* Handwritten note */}
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold/60 animate-float">
            * Web • Video • AI • All in one place
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20">
        <span className="font-[family-name:var(--font-caveat)] text-sm text-gold/50">
          Scroll down
        </span>
        <div className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-gold/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
