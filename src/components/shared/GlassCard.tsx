"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={`
        glass-card rounded-xl p-6
        ${hover ? "transition-all duration-300 hover:scale-[1.02] hover:-rotate-1 hover:shadow-xl" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
