"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "120px 24px",
          textAlign: "center",
        }}
      >
        <ShoppingBag size={48} strokeWidth={1} style={{ color: "#C8C4BF", marginBottom: "24px" }} />
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "32px",
            fontWeight: 500,
            color: "#1A1A1A",
            marginBottom: "12px",
          }}
        >
          Tu carrito está vacío
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            fontWeight: 300,
            color: "#9A9590",
            marginBottom: "32px",
          }}
        >
          Descubrí nuestra colección y encontrá tu próxima pieza favorita.
        </p>
        <Link href="/shop">
          <Button size="lg" variant="primary">
            Ver colección
            <ArrowRight size={16} strokeWidth={1.5} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 48px" }}>
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "40px",
          fontWeight: 500,
          color: "#1A1A1A",
          marginBottom: "48px",
          letterSpacing: "-0.01em",
        }}
      >
        Tu carrito
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "#9A9590",
            marginLeft: "12px",
          }}
        >
          ({totalItems()} {totalItems() === 1 ? "artículo" : "artículos"})
        </span>
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: "64px",
          alignItems: "start",
        }}
        className="cart-layout"
      >
        {/* Items */}
        <div>
          {items.map((item, index) => (
            <div key={item.id}>
              {index > 0 && (
                <div style={{ borderTop: "1px solid #EDE9E3", margin: "24px 0" }} />
              )}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "100px 1fr",
                  gap: "24px",
                  alignItems: "center",
                }}
              >
                {/* Image */}
                <Link href={`/product/${item.slug}`}>
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "3/4",
                      backgroundColor: "#EDE9E3",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="100px"
                    />
                  </div>
                </Link>

                {/* Details */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      style={{ textDecoration: "none" }}
                    >
                      <h3
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "15px",
                          fontWeight: 400,
                          color: "#1A1A1A",
                          marginBottom: "6px",
                          lineHeight: "1.4",
                        }}
                      >
                        {item.name}
                      </h3>
                    </Link>
                    <p
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: "16px",
                        fontWeight: 500,
                        color: "#1A1A1A",
                        marginBottom: "16px",
                      }}
                    >
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity controls */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0",
                        border: "1px solid #EDE9E3",
                        width: "fit-content",
                      }}
                    >
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          width: "32px",
                          height: "32px",
                          backgroundColor: "transparent",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#1A1A1A",
                        }}
                      >
                        <Minus size={12} strokeWidth={1.5} />
                      </button>
                      <span
                        style={{
                          width: "32px",
                          textAlign: "center",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "13px",
                          fontWeight: 400,
                          color: "#1A1A1A",
                          borderLeft: "1px solid #EDE9E3",
                          borderRight: "1px solid #EDE9E3",
                          lineHeight: "32px",
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          width: "32px",
                          height: "32px",
                          backgroundColor: "transparent",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#1A1A1A",
                        }}
                      >
                        <Plus size={12} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <p
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: "18px",
                        fontWeight: 500,
                        color: "#1A1A1A",
                        marginBottom: "12px",
                      }}
                    >
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#9A9590",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "12px",
                        fontWeight: 300,
                        letterSpacing: "0.04em",
                      }}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div
          style={{
            backgroundColor: "#EDE9E3",
            padding: "32px",
            position: "sticky",
            top: "120px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "22px",
              fontWeight: 500,
              color: "#1A1A1A",
              marginBottom: "24px",
            }}
          >
            Resumen
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: "#2D2D2D",
                  }}
                >
                  {item.name} × {item.quantity}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 400,
                    color: "#1A1A1A",
                  }}
                >
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid #C8C4BF",
              paddingTop: "16px",
              marginBottom: "8px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 300,
                color: "#9A9590",
              }}
            >
              Envío
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                color: totalPrice() >= 50000 ? "#27AE60" : "#1A1A1A",
              }}
            >
              {totalPrice() >= 50000 ? "Gratis" : "A calcular"}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                color: "#1A1A1A",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Total
            </span>
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "22px",
                fontWeight: 600,
                color: "#1A1A1A",
              }}
            >
              {formatPrice(totalPrice())}
            </span>
          </div>

          <Link href="/checkout" style={{ display: "block" }}>
            <Button size="lg" variant="primary" style={{ width: "100%" }}>
              Continuar al pago
              <ArrowRight size={16} strokeWidth={1.5} />
            </Button>
          </Link>

          <Link href="/shop" style={{ display: "block", marginTop: "12px" }}>
            <Button size="md" variant="ghost" style={{ width: "100%", color: "#9A9590" }}>
              Seguir comprando
            </Button>
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
