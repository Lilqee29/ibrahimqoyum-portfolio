"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl cursor-pointer relative overflow-hidden";

    const variants = {
      primary:
        "bg-gradient-to-r from-burgundy to-burgundy/90 text-cream hover:from-burgundy hover:to-racing-gold hover:shadow-lg hover:shadow-burgundy/30 hover:scale-105 active:scale-95",
      secondary:
        "bg-cream/50 border-2 border-burgundy/30 text-burgundy hover:bg-burgundy hover:text-cream hover:border-burgundy hover:shadow-lg hover:shadow-burgundy/20 active:scale-95",
      ghost:
        "bg-transparent text-burgundy hover:bg-burgundy/10 active:scale-95",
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
