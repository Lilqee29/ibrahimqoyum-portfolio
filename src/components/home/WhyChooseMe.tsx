"use client";

import { useEffect, useRef } from "react";
import { Zap, Bot, MapPin, Film } from "lucide-react";

const reasons = [
  { number: "01", title: "One-shot, no drama", description: "EUR 1,000 and everything dey set. No hidden fees, no long contracts.", icon: "Zap",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80" },
  { number: "02", title: "24/7 AI support", description: "Chatbot wey dey answer your customers while you dey sleep.", icon: "Bot",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80" },
  { number: "03", title: "Local SEO magic", description: "Google Business Profile wey go make dem find you for Rennes.", icon: "MapPin",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80" },
  { number: "04", title: "Video + Web combo", description: "No be everybody fit do both. I fit handle your entire digital presence.", icon: "Film",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80" },
];

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap size={24} />, Bot: <Bot size={24} />, MapPin: <MapPin size={24} />, Film: <Film size={24} />,
};

export default function WhyChooseMe() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      itemsRef.current.forEach((item) => { if (item) { item.style.opacity = "1"; item.style.transform = "none"; } });
      return;
    }

    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        itemsRef.current.forEach((item, index) => {
          if (item) {
            gsap.fromTo(item,
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.7, delay: index * 0.1, ease: "power3.out",
                scrollTrigger: { trigger: item, start: "top 85%", once: true } }
            );
          }
        });
      });
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-burgundy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/90 via-burgundy to-burgundy/90" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-caveat)] text-xl text-gold mb-4">Why you go choose me?</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-cream mb-6">Why Choose Me</h2>
          <div className="luxury-divider max-w-xs mx-auto">
            <span className="text-gold text-2xl">&#9670;</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div key={reason.number} ref={(el) => { itemsRef.current[index] = el; }} className="opacity-0">
              <div className="glass-dark rounded-2xl overflow-hidden h-full group hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 border border-gold/10">
                <div className="aspect-video relative overflow-hidden">
                  <img src={reason.image} alt={reason.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                  <div className="absolute bottom-2 left-3">
                    <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-gold/30">{reason.number}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-gold mb-3 group-hover:scale-110 transition-transform">{iconMap[reason.icon]}</div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-cream mb-2 group-hover:text-gold transition-colors">{reason.title}</h3>
                  <p className="text-cream/70 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="font-[family-name:var(--font-caveat)] text-2xl text-gold">&ldquo;You need this. I fit deliver.&rdquo;</p>
        </div>
      </div>
    </section>
  );
}
