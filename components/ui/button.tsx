"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, children, className, disabled, style, ...props }, ref) => {
    const base: React.CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      fontFamily: "'Inter', sans-serif",
      fontWeight: 400,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      border: "none",
      cursor: disabled || loading ? "not-allowed" : "pointer",
      opacity: disabled || loading ? 0.6 : 1,
      transition: "all 0.2s ease",
      whiteSpace: "nowrap",
    };

    const sizes: Record<string, React.CSSProperties> = {
      sm: { fontSize: "11px", padding: "8px 16px" },
      md: { fontSize: "12px", padding: "12px 28px" },
      lg: { fontSize: "13px", padding: "16px 40px" },
    };

    const variants: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: "#1A1A1A",
        color: "#F8F5F0",
      },
      secondary: {
        backgroundColor: "#F8F5F0",
        color: "#1A1A1A",
        border: "1px solid #EDE9E3",
      },
      outline: {
        backgroundColor: "transparent",
        color: "#1A1A1A",
        border: "1px solid #1A1A1A",
      },
      ghost: {
        backgroundColor: "transparent",
        color: "#9A9590",
      },
      accent: {
        backgroundColor: "#C9A96E",
        color: "#1A1A1A",
      },
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
        {...props}
      >
        {loading ? "Cargando..." : children}
      </button>
    );
  }
);

Button.displayName = "Button";
