"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Button from "@/components/shared/Button";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Simple text reveal animation
    const title = titleRef.current;
    const subtitle = subtitleRef.current;

    if (title) {
      title.style.opacity = "0";
      title.style.transform = "translateY(20px)";
      setTimeout(() => {
        title.style.transition = "all 0.8s ease-out";
        title.style.opacity = "1";
        title.style.transform = "translateY(0)";
      }, 200);
    }

    if (subtitle) {
      subtitle.style.opacity = "0";
      subtitle.style.transform = "translateY(20px)";
      setTimeout(() => {
        subtitle.style.transition = "all 0.8s ease-out";
        subtitle.style.opacity = "1";
        subtitle.style.transform = "translateY(0)";
      }, 400);
    }
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-burgundy/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-racing-gold/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Handwritten accent */}
        <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-4">
          Hey, how you dey? 👋
        </p>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold text-burgundy mb-6 leading-tight"
        >
          IBRAHIM
          <br />
          <span className="text-deep-wine">QOYUM</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-deep-wine/80 mb-8 max-w-2xl mx-auto"
        >
          I dey build digital things wey actually work.
          <br />
          <span className="text-burgundy">Web design</span> •{" "}
          <span className="text-burgundy">Video editing</span> •{" "}
          <span className="text-burgundy">AI automation</span>
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/works">
            <Button size="lg">
              See Wetin I Don Create
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="secondary" size="lg">
              You Need This
            </Button>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-burgundy/50">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
