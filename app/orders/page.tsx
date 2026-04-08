import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mis pedidos" };

const statusLabel: Record<string, { label: string; variant: "default" | "accent" | "success" | "error" | "warning" }> = {
  PENDING: { label: "Pendiente", variant: "warning" },
  PAID: { label: "Pagado", variant: "success" },
  SHIPPED: { label: "Enviado", variant: "accent" },
  DELIVERED: { label: "Entregado", variant: "success" },
  CANCELLED: { label: "Cancelado", variant: "error" },
};

export default async function OrdersPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "64px 48px" }}>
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
        Mis pedidos
      </h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "22px",
              color: "#1A1A1A",
              marginBottom: "12px",
            }}
          >
            Todavía no realizaste ningún pedido
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              color: "#9A9590",
            }}
          >
            Explorá nuestra colección y encontrá tu próxima pieza favorita.
          </p>
          <Link href="/shop" style={{ display: "inline-block", marginTop: "24px" }}>
            <button
              style={{
                backgroundColor: "#1A1A1A",
                color: "#F8F5F0",
                border: "none",
                padding: "14px 32px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              Ver colección
            </button>
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {orders.map((order) => {
            const st = statusLabel[order.status] ?? { label: order.status, variant: "default" as const };
            return (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EDE9E3",
                    padding: "24px 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "border-color 0.2s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "#1A1A1A")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "#EDE9E3")
                  }
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#1A1A1A",
                          letterSpacing: "0.04em",
                        }}
                      >
                        #{order.id.slice(-8).toUpperCase()}
                      </span>
                      <Badge variant={st.variant}>{st.label}</Badge>
                    </div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "12px",
                        fontWeight: 300,
                        color: "#9A9590",
                      }}
                    >
                      {order.items.length} artículo{order.items.length !== 1 ? "s" : ""} ·{" "}
                      {new Date(order.createdAt).toLocaleDateString("es-AR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <span
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: "18px",
                        fontWeight: 500,
                        color: "#1A1A1A",
                      }}
                    >
                      {formatPrice(order.total)}
                    </span>
                    <ArrowRight size={16} strokeWidth={1.5} style={{ color: "#9A9590" }} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
