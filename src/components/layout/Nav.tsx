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

  if (isTouchDevice) {
    return <MobileNav pathname={pathname} />;
  }

  return (
    <>
      {/* Edge hint */}
      <div
        className="fixed left-0 top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-burgundy/20 to-racing-gold/20 rounded-r-full z-40 hover:w-2 hover:from-burgundy/40 hover:to-racing-gold/40 transition-all duration-300 cursor-pointer"
        onMouseEnter={() => setIsOpen(true)}
      />

      {/* Main nav */}
      <nav
        className={`
          fixed left-0 top-1/2 -translate-y-1/2 z-50
          transition-all duration-300 ease-out
          ${isOpen ? "translate-x-3" : "-translate-x-full"}
        `}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="glass-card rounded-2xl p-3 shadow-xl shadow-burgundy/10">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`
                    group relative flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-gradient-to-r from-burgundy to-burgundy/90 text-cream"
                        : "text-burgundy hover:bg-burgundy/10"
                    }
                  `}
                  onClick={() => setIsOpen(false)}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute -left-3 w-1.5 h-1.5 bg-racing-gold rounded-full animate-pulse" />
                  )}

                  {/* Icon */}
                  <span
                    className={`
                      transition-all duration-200
                      ${isActive ? "text-cream" : "group-hover:scale-110 group-hover:text-racing-gold"}
                    `}
                  >
                    {item.icon}
                  </span>

                  {/* Label */}
                  <span
                    className={`
                      font-medium whitespace-nowrap overflow-hidden transition-all duration-300
                      ${isOpen ? "w-auto opacity-100" : "w-0 opacity-0"}
                    `}
                  >
                    {item.label}
                  </span>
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
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-3 glass-card rounded-xl shadow-lg text-burgundy"
        aria-label="Toggle navigation"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-burgundy/30 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Nav panel */}
      <nav
        className={`
          fixed left-0 top-0 h-full w-64 glass-card z-50 rounded-r-2xl
          transform transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="pt-20 px-4">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-gradient-to-r from-burgundy to-burgundy/90 text-cream"
                        : "text-burgundy hover:bg-burgundy/10"
                    }
                  `}
                  onClick={() => setIsOpen(false)}
                >
                  <span className={isActive ? "text-cream" : "text-burgundy"}>
                    {item.icon}
                  </span>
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
