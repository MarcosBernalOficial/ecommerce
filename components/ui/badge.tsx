interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "success" | "error" | "warning";
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: { backgroundColor: "#EDE9E3", color: "#1A1A1A" },
  accent: { backgroundColor: "#C9A96E", color: "#1A1A1A" },
  success: { backgroundColor: "#D4EDDA", color: "#155724" },
  error: { backgroundColor: "#F8D7DA", color: "#721C24" },
  warning: { backgroundColor: "#FFF3CD", color: "#856404" },
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: "0",
        fontFamily: "'Inter', sans-serif",
        fontSize: "10px",
        fontWeight: 500,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        ...variantStyles[variant],
      }}
    >
      {children}
    </span>
  );
}
