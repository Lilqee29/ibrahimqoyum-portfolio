"use client";

import Button from "@/components/shared/Button";
import GlassCard from "@/components/shared/GlassCard";

const deliverables = [
  "Custom landing page (mobile-first, fast, beautiful)",
  "Cal.com booking integration (customers fit book you direct)",
  "AI chatbot (answer common questions 24/7)",
  "Google Business Profile setup (show up for local search)",
  "Auto-reply system (email/SMS when customers reach out)",
  "Training session (I go teach you how to use everything)",
];

const beforeAfter = [
  {
    before: "No online presence",
    after: "Professional landing page wey dey convert",
  },
  {
    before: "Missing calls and messages",
    after: "Auto-reply + booking system wey dey work 24/7",
  },
  {
    before: "Customers no dey find you",
    after: "Google Business Profile wey dey show for local search",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
            You need this. I fit deliver.
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-burgundy">
            Services
          </h1>
        </div>

        {/* Main package */}
        <div className="max-w-3xl mx-auto mb-20">
          <GlassCard className="text-center">
            {/* Price */}
            <div className="mb-8">
              <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
                One-time payment
              </p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-[family-name:var(--font-playfair)] text-6xl md:text-7xl font-bold text-burgundy">
                  €1,000
                </span>
                <span className="text-deep-wine/60">/one-shot</span>
              </div>
            </div>

            {/* Deliverables */}
            <div className="text-left mb-8">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-6">
                Wetin You Go Get
              </h3>
              <ul className="space-y-4">
                {deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-neon-amber mt-1">✓</span>
                    <span className="text-deep-wine/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <Button size="lg" className="w-full md:w-auto">
              Book Am Now
            </Button>

            {/* Handwritten note */}
            <p className="font-[family-name:var(--font-caveat)] text-lg text-racing-gold mt-6">
              * Optional maintenance: €100-200/month after the one-shot
            </p>
          </GlassCard>
        </div>

        {/* Before/After */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
              How e go be
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-burgundy">
              Before & After
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beforeAfter.map((item, index) => (
              <div key={index} className="glass-card p-6">
                <div className="mb-4">
                  <span className="px-3 py-1 text-xs font-medium bg-soft-rose/30 text-deep-wine rounded-full">
                    Before
                  </span>
                  <p className="text-deep-wine/60 mt-2 line-through">{item.before}</p>
                </div>
                <div>
                  <span className="px-3 py-1 text-xs font-medium bg-racing-gold/20 text-burgundy rounded-full">
                    After
                  </span>
                  <p className="text-burgundy font-medium mt-2">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why this matters */}
        <div className="text-center mb-20">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-burgundy mb-6">
            Why You Need This
          </h2>
          <p className="text-lg text-deep-wine/70 max-w-2xl mx-auto">
            Your customers dey search for you online. If dem no fit find you, dem go find your competitor.
            A professional online presence dey help you:
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <span className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-full">Get more customers</span>
            <span className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-full">Save time with automation</span>
            <span className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-full">Look professional</span>
            <span className="px-4 py-2 bg-burgundy/10 text-burgundy rounded-full">Work 24/7 without sleeping</span>
          </div>
        </div>

        {/* Booking embed */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-2">
              Ready to start?
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-burgundy">
              Book a Call
            </h2>
          </div>

          <GlassCard>
            {/* Cal.com embed placeholder */}
            <div className="aspect-video bg-burgundy/5 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="font-[family-name:var(--font-caveat)] text-xl text-burgundy/60 mb-4">
                  Cal.com booking embed go here
                </p>
                <Button variant="secondary">
                  Book on Cal.com
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
