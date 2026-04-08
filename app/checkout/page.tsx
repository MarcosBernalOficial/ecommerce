"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Argentina",
  });

  if (status === "unauthenticated") {
    return (
      <div
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "28px",
            fontWeight: 500,
            color: "#1A1A1A",
            marginBottom: "16px",
          }}
        >
          Iniciá sesión para continuar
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
          Necesitás una cuenta para finalizar tu compra.
        </p>
        <Link href="/auth/login">
          <Button size="lg" variant="primary">
            Iniciar sesión
          </Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.id,
            quantity: i.quantity,
            price: i.price,
          })),
          address: form,
          total: totalPrice(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Error al procesar el pedido.");
        setLoading(false);
        return;
      }

      clearCart();
      router.push(`/orders/${data.order.id}?success=1`);
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "64px 48px" }}>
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
        Checkout
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: "64px",
          alignItems: "start",
        }}
        className="checkout-layout"
      >
        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Shipping */}
          <section style={{ marginBottom: "40px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  backgroundColor: "#1A1A1A",
                  color: "#F8F5F0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                1
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "20px",
                  fontWeight: 500,
                  color: "#1A1A1A",
                }}
              >
                Dirección de envío
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Input
                label="Calle y número"
                value={form.street}
                onChange={(e) => handleChange("street", e.target.value)}
                placeholder="Av. Corrientes 1234"
                required
              />
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
              >
                <Input
                  label="Ciudad"
                  value={form.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  placeholder="Buenos Aires"
                  required
                />
                <Input
                  label="Provincia"
                  value={form.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  placeholder="CABA"
                  required
                />
              </div>
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
              >
                <Input
                  label="Código Postal"
                  value={form.zipCode}
                  onChange={(e) => handleChange("zipCode", e.target.value)}
                  placeholder="1000"
                  required
                />
                <Input
                  label="País"
                  value={form.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  placeholder="Argentina"
                  required
                />
              </div>
            </div>
          </section>

          {/* Payment - Mock */}
          <section>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  backgroundColor: "#1A1A1A",
                  color: "#F8F5F0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                }}
              >
                2
              </div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "20px",
                  fontWeight: 500,
                  color: "#1A1A1A",
                }}
              >
                Pago
              </h2>
            </div>

            <div
              style={{
                backgroundColor: "#EDE9E3",
                padding: "20px",
                border: "1px dashed #C8C4BF",
                marginBottom: "24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Lock size={16} strokeWidth={1.5} style={{ color: "#9A9590" }} />
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: "#9A9590",
                  }}
                >
                  Pago seguro con Stripe (modo test). En producción se procesaría aquí.
                </p>
              </div>
            </div>

            {error && (
              <div
                style={{
                  backgroundColor: "#F8D7DA",
                  border: "1px solid #F5C6CB",
                  padding: "12px 16px",
                  marginBottom: "24px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#721C24",
                }}
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              variant="primary"
              loading={loading}
              style={{ width: "100%" }}
            >
              <Lock size={16} strokeWidth={1.5} />
              Confirmar pedido — {formatPrice(totalPrice())}
            </Button>
          </section>
        </form>

        {/* Order summary */}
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
              fontSize: "20px",
              fontWeight: 500,
              color: "#1A1A1A",
              marginBottom: "24px",
            }}
          >
            Tu pedido
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "20px",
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
                    flex: 1,
                    paddingRight: "12px",
                  }}
                >
                  {item.name}
                  <span style={{ color: "#9A9590" }}> × {item.quantity}</span>
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 400,
                    color: "#1A1A1A",
                    whiteSpace: "nowrap",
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
              display: "flex",
              justifyContent: "space-between",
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
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
