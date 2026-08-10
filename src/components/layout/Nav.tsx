"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    path: "/",
    label: "Home",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/works",
    label: "Works",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/services",
    label: "Services",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: "/blog",
    label: "Blog",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
          {isOpen ? (
            <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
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
