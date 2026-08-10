"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  dark?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
  dark = false,
}: GlassCardProps) {
  return (
    <div
      className={`
        ${dark ? "glass-card-dark" : "glass-card"} rounded-2xl p-6
        ${hover ? "transition-all duration-300 hover:shadow-xl hover:shadow-burgundy/10 hover:-translate-y-1" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
