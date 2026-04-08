"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, ChevronLeft, Plus, Minus } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice, parseImages } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string;
  stock: number;
  featured: boolean;
  category: { name: string; slug: string };
}

export function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((s) => s.addItem);
  const images = parseImages(product.images);

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        slug: product.slug,
        image: images[0] ?? "/placeholder.jpg",
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "48px 48px 0" }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: "40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link
            href="/shop"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              color: "#9A9590",
              textDecoration: "none",
            }}
          >
            <ChevronLeft size={14} strokeWidth={1.5} />
            Colección
          </Link>
          <span style={{ color: "#C8C4BF", fontSize: "12px" }}>/</span>
          <Link
            href={`/shop?category=${product.category.slug}`}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              color: "#9A9590",
              textDecoration: "none",
            }}
          >
            {product.category.name}
          </Link>
          <span style={{ color: "#C8C4BF", fontSize: "12px" }}>/</span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              color: "#1A1A1A",
            }}
          >
            {product.name}
          </span>
        </div>
      </nav>

      {/* Main grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="product-detail-grid"
      >
        {/* Images */}
        <div>
          {/* Main image */}
          <div
            style={{
              position: "relative",
              aspectRatio: "3/4",
              backgroundColor: "#EDE9E3",
              marginBottom: "12px",
              overflow: "hidden",
            }}
          >
            <Image
              src={images[selectedImage] ?? "/placeholder.jpg"}
              alt={product.name}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {product.featured && (
              <div style={{ position: "absolute", top: "16px", left: "16px" }}>
                <Badge variant="accent">Destacado</Badge>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div style={{ display: "flex", gap: "8px" }}>
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  style={{
                    position: "relative",
                    width: "72px",
                    height: "96px",
                    border: `2px solid ${i === selectedImage ? "#1A1A1A" : "transparent"}`,
                    background: "none",
                    padding: 0,
                    cursor: "pointer",
                    overflow: "hidden",
                    backgroundColor: "#EDE9E3",
                  }}
                >
                  <Image src={img} alt="" fill style={{ objectFit: "cover" }} sizes="72px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ paddingTop: "8px" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#9A9590",
              marginBottom: "12px",
            }}
          >
            {product.category.name}
          </p>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 500,
              color: "#1A1A1A",
              letterSpacing: "-0.01em",
              lineHeight: "1.2",
              marginBottom: "20px",
            }}
          >
            {product.name}
          </h1>

          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "28px",
              fontWeight: 500,
              color: "#1A1A1A",
              marginBottom: "32px",
            }}
          >
            {formatPrice(product.price)}
          </p>

          {/* Stock */}
          <div style={{ marginBottom: "32px" }}>
            {product.stock > 10 ? (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#27AE60", fontWeight: 400 }}>
                En stock
              </p>
            ) : product.stock > 0 ? (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#C9A96E", fontWeight: 400 }}>
                Últimas {product.stock} unidades
              </p>
            ) : (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#C0392B", fontWeight: 400 }}>
                Sin stock
              </p>
            )}
          </div>

          {/* Quantity */}
          {product.stock > 0 && (
            <div style={{ marginBottom: "24px" }}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#1A1A1A",
                  marginBottom: "12px",
                }}
              >
                Cantidad
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1px solid #EDE9E3", width: "fit-content" }}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "transparent",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#1A1A1A",
                  }}
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span
                  style={{
                    width: "40px",
                    textAlign: "center",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    fontWeight: 400,
                    color: "#1A1A1A",
                    borderLeft: "1px solid #EDE9E3",
                    borderRight: "1px solid #EDE9E3",
                    lineHeight: "40px",
                  }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "transparent",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#1A1A1A",
                  }}
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          )}

          {/* Add to cart */}
          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            size="lg"
            variant={added ? "accent" : "primary"}
            style={{ width: "100%", marginBottom: "12px" }}
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {added ? "¡Agregado!" : product.stock === 0 ? "Sin stock" : "Agregar al carrito"}
          </Button>

          <Link href="/cart" style={{ display: "block" }}>
            <Button variant="outline" size="lg" style={{ width: "100%" }}>
              Ver carrito
            </Button>
          </Link>

          {/* Divider */}
          <div style={{ borderTop: "1px solid #EDE9E3", margin: "32px 0" }} />

          {/* Description */}
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#1A1A1A",
                marginBottom: "12px",
              }}
            >
              Descripción
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 300,
                color: "#2D2D2D",
                lineHeight: "1.8",
              }}
            >
              {product.description}
            </p>
          </div>

          {/* Shipping info */}
          <div style={{ borderTop: "1px solid #EDE9E3", marginTop: "32px", paddingTop: "24px" }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 300,
                color: "#9A9590",
                lineHeight: "1.7",
              }}
            >
              Envío gratuito en compras mayores a $50.000 · Devoluciones dentro de los 30 días
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-detail-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </div>
  );
}
