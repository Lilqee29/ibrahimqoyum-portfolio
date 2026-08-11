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
  { before: "No online presence", after: "Professional landing page wey dey convert" },
  { before: "Missing calls and messages", after: "Auto-reply + booking system wey dey work 24/7" },
  { before: "Customers no dey find you", after: "Google Business Profile wey dey show for local search" },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen py-24 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">You need this. I fit deliver.</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl font-bold text-navy mb-6">Services</h1>
          <div className="luxury-divider max-w-xs mx-auto"><span className="text-gold text-2xl">&#9670;</span></div>
        </div>

        <div className="max-w-3xl mx-auto mb-20">
          <GlassCard className="text-center">
            <div className="mb-8">
              <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-2">One-time payment</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-[family-name:var(--font-playfair)] text-6xl md:text-7xl font-bold text-navy">EUR 1,000</span>
                <span className="text-text-muted">/one-shot</span>
              </div>
            </div>

            <div className="text-left mb-8">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy mb-6">Wetin You Go Get</h3>
              <ul className="space-y-4">
                {deliverables.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-gold mt-1 text-lg">&#10003;</span>
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button size="lg" className="w-full md:w-auto">Book Am Now</Button>
            <p className="font-[family-name:var(--font-caveat)] text-lg text-gold/60 mt-6">* Optional maintenance: EUR 100-200/month after the one-shot</p>
          </GlassCard>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">How e go be</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-navy">Before &amp; After</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beforeAfter.map((item, index) => (
              <div key={index} className="glass rounded-xl p-6 border border-gold/20">
                <div className="mb-4">
                  <span className="px-3 py-1 text-xs font-medium bg-burgundy/10 text-burgundy rounded-full">Before</span>
                  <p className="text-text-muted mt-2 line-through">{item.before}</p>
                </div>
                <div>
                  <span className="px-3 py-1 text-xs font-medium bg-gold/20 text-gold rounded-full">After</span>
                  <p className="text-navy font-medium mt-2">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">Ready to start?</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-navy">Book a Call</h2>
          </div>
          <GlassCard>
            <div className="aspect-video bg-navy/5 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="font-[family-name:var(--font-caveat)] text-xl text-text-muted mb-4">Cal.com booking embed go here</p>
                <Button variant="outline">Book on Cal.com</Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
