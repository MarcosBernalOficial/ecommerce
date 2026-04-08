"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ShoppingBag, Heart } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice, parseImages } from "@/lib/utils";
import { Badge } from "./badge";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string;
  categoryName: string;
  stock: number;
  featured?: boolean;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  images,
  categoryName,
  stock,
  featured,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const imageList = parseImages(images);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      id,
      name,
      price,
      slug,
      image: imageList[0] ?? "/placeholder.jpg",
    });
  }

  return (
    <Link
      href={`/product/${slug}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ cursor: "pointer" }}
      >
        {/* Image container */}
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            backgroundColor: "#EDE9E3",
            overflow: "hidden",
            marginBottom: "14px",
          }}
        >
          <Image
            src={imageList[0] ?? "/placeholder.jpg"}
            alt={name}
            fill
            style={{
              objectFit: "cover",
              transition: "transform 0.6s ease",
              transform: hovered ? "scale(1.05)" : "scale(1)",
            }}
            sizes="(max-width: 600px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />

          {/* Overlay on hover */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(26,26,26,0.12)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          />

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              right: "12px",
              backgroundColor: "#1A1A1A",
              color: "#F8F5F0",
              border: "none",
              padding: "10px 16px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(8px)",
              transition: "all 0.3s ease",
            }}
          >
            <ShoppingBag size={14} strokeWidth={1.5} />
            {stock === 0 ? "Sin stock" : "Agregar al carrito"}
          </button>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setWishlist(!wishlist);
            }}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: "rgba(248,245,240,0.9)",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            <Heart
              size={14}
              strokeWidth={1.5}
              fill={wishlist ? "#1A1A1A" : "none"}
            />
          </button>

          {/* Badges */}
          <div
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {featured && <Badge variant="accent">Destacado</Badge>}
            {stock === 0 && <Badge variant="default">Agotado</Badge>}
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "0 2px" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#9A9590",
              marginBottom: "4px",
            }}
          >
            {categoryName}
          </p>
          <h3
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              color: "#1A1A1A",
              marginBottom: "6px",
              lineHeight: "1.4",
            }}
            className="line-clamp-2"
          >
            {name}
          </h3>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "15px",
              fontWeight: 500,
              color: "#1A1A1A",
            }}
          >
            {formatPrice(price)}
          </p>
        </div>
      </article>
    </Link>
  );
}
