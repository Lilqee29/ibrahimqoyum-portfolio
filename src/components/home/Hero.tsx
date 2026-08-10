"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Button from "@/components/shared/Button";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Just show everything without animation
      [nameRef, taglineRef, subtitleRef, ctaRef, decorRef].forEach((ref) => {
        if (ref.current) {
          ref.current.style.opacity = "1";
          ref.current.style.transform = "none";
        }
      });
      return;
    }

    // Dynamic import GSAP
    import("gsap").then(({ gsap }) => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Set initial states
      gsap.set([nameRef.current, taglineRef.current, subtitleRef.current, ctaRef.current, decorRef.current], {
        opacity: 0,
        y: 40,
      });

      // Staggered entrance
      tl.to(decorRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      })
        .to(
          nameRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
          },
          "-=0.6"
        )
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.3"
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.3"
        );

      // Floating animation for decoration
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
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden checkered-bg"
    >
      {/* Background decorations */}
      <div ref={decorRef} className="absolute inset-0 pointer-events-none">
        {/* Large burgundy circle */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-burgundy/8 rounded-full blur-3xl" />
        {/* Gold accent circle */}
        <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-racing-gold/10 rounded-full blur-3xl" />
        {/* Racing stripe */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-burgundy/20 to-transparent" />
        {/* Decorative dots */}
        <div className="absolute top-20 right-20 grid grid-cols-3 gap-2 opacity-20">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-burgundy rounded-full" />
          ))}
        </div>
        {/* Speed lines */}
        <div className="absolute bottom-32 left-10 space-y-2 opacity-10">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-px bg-gradient-to-r from-burgundy to-transparent"
              style={{ width: `${60 + i * 30}px` }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Handwritten intro */}
        <p
          ref={taglineRef}
          className="font-[family-name:var(--font-caveat)] text-2xl text-burgundy/70 mb-6"
        >
          Hey, how you dey? 👋
        </p>

        {/* Main name - big and bold */}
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
          className="text-xl md:text-2xl text-deep-wine/80 mb-4 max-w-2xl mx-auto leading-relaxed"
        >
          I dey build digital things wey actually work.
        </p>

        {/* Skills badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: "Web Design", color: "bg-burgundy" },
            { label: "Video Editing", color: "bg-racing-gold" },
            { label: "AI Automation", color: "bg-neon-amber" },
          ].map((skill) => (
            <span
              key={skill.label}
              className={`${skill.color} text-cream px-5 py-2 rounded-full text-sm font-medium`}
            >
              {skill.label}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/works">
            <Button size="lg" className="min-w-[200px]">
              See Wetin I Don Create
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="secondary" size="lg" className="min-w-[200px]">
              You Need This
            </Button>
          </Link>
        </div>

        {/* Handwritten note */}
        <p className="font-[family-name:var(--font-caveat)] text-lg text-racing-gold mt-12 animate-float">
          * Web • Video • AI • All in one place
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-[family-name:var(--font-caveat)] text-sm text-burgundy/50">
          Scroll down
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5 text-burgundy/50"
        >
          <path
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
