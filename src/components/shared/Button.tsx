"use client";

import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "outline" | "outline-light" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "gold", size = "md", className = "", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg cursor-pointer relative overflow-hidden";

    const variants = {
      gold:
        "bg-gradient-to-r from-gold to-gold-light text-navy hover:from-gold-light hover:to-gold hover:shadow-lg hover:shadow-gold/30 hover:scale-105 active:scale-95 font-semibold",
      outline:
        "bg-transparent border-2 border-gold/40 text-gold hover:bg-gold/10 hover:border-gold hover:shadow-lg hover:shadow-gold/20 active:scale-95",
      "outline-light":
        "bg-transparent border-2 border-cream/30 text-cream hover:bg-cream/10 hover:border-cream hover:shadow-lg hover:shadow-cream/20 active:scale-95",
      ghost:
        "bg-transparent text-gold hover:bg-gold/10 active:scale-95",
    };

    const sizes = {
      sm: "px-5 py-2.5 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
