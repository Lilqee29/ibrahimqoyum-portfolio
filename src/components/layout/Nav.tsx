"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, DollarSign, BookOpen, Menu, X } from "lucide-react";

const navItems = [
  { path: "/", label: "Home", icon: <Home size={20} /> },
  { path: "/works", label: "Works", icon: <Briefcase size={20} /> },
  { path: "/services", label: "Services", icon: <DollarSign size={20} /> },
  { path: "/blog", label: "Blog", icon: <BookOpen size={20} /> },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  if (isTouchDevice) return <MobileNav pathname={pathname} />;

  return (
    <>
      <div className="fixed left-0 top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-gold/20 to-burgundy/20 rounded-r-full z-40 hover:w-2 hover:from-gold/40 hover:to-burgundy/40 transition-all duration-300 cursor-pointer" onMouseEnter={() => setIsOpen(true)} />
      <nav className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-300 ease-out ${isOpen ? "translate-x-3" : "-translate-x-full"}`} onMouseLeave={() => setIsOpen(false)}>
        <div className="glass-dark rounded-2xl p-3 shadow-xl shadow-navy/50">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link key={item.path} href={item.path}
                  className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? "bg-gradient-to-r from-gold to-gold-light text-navy" : "text-cream/70 hover:bg-cream/10"}`}
                  onClick={() => setIsOpen(false)}>
                  {isActive && <span className="absolute -left-3 w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />}
                  <span className={`transition-all duration-200 ${isActive ? "text-navy" : "group-hover:scale-110 group-hover:text-gold"}`}>{item.icon}</span>
                  <span className={`font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isOpen ? "w-auto opacity-100" : "w-0 opacity-0"}`}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

function MobileNav({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className="fixed top-4 left-4 z-50 p-3 glass-dark rounded-xl shadow-lg text-gold" aria-label="Toggle navigation">
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      {isOpen && <div className="fixed inset-0 bg-navy/50 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)} />}
      <nav className={`fixed left-0 top-0 h-full w-64 glass-dark z-50 rounded-r-2xl transform transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="pt-20 px-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link key={item.path} href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? "bg-gradient-to-r from-gold to-gold-light text-navy" : "text-cream/70 hover:bg-cream/10"}`}
                  onClick={() => setIsOpen(false)}>
                  <span className={isActive ? "text-navy" : "text-gold"}>{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
