"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  slug: string;
}

export function CategoryCard({ name, slug }: CategoryCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={`/shop?category=${slug}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          backgroundColor: hovered ? "#1A1A1A" : "#EDE9E3",
          padding: "40px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background-color 0.2s",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "22px",
            fontWeight: 500,
            color: hovered ? "#F8F5F0" : "#1A1A1A",
            transition: "color 0.2s",
          }}
        >
          {name}
        </span>
        <ArrowRight
          size={18}
          strokeWidth={1}
          style={{
            color: hovered ? "#F8F5F0" : "#9A9590",
            transition: "color 0.2s",
          }}
        />
      </div>
    </Link>
  );
}
