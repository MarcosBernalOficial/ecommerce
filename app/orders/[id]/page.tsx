import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice, parseImages } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Detalle del pedido" };

const statusLabel: Record<string, { label: string; variant: "default" | "accent" | "success" | "error" | "warning" }> = {
  PENDING: { label: "Pendiente", variant: "warning" },
  PAID: { label: "Pagado", variant: "success" },
  SHIPPED: { label: "Enviado", variant: "accent" },
  DELIVERED: { label: "Entregado", variant: "success" },
  CANCELLED: { label: "Cancelado", variant: "error" },
};

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ success?: string }>;
}

export default async function OrderDetailPage({ params, searchParams }: Props) {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const { id } = await params;
  const { success } = await searchParams;

  const order = await prisma.order.findFirst({
    where: { id, userId: session.user.id },
    include: {
      items: { include: { product: { include: { category: true } } } },
      address: true,
    },
  });

  if (!order) notFound();

  const st = statusLabel[order.status] ?? { label: order.status, variant: "default" as const };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "64px 48px" }}>
      {/* Success banner */}
      {success === "1" && (
        <div
          style={{
            backgroundColor: "#D4EDDA",
            border: "1px solid #C3E6CB",
            padding: "20px 24px",
            marginBottom: "40px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <CheckCircle size={20} style={{ color: "#155724" }} strokeWidth={1.5} />
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 400,
              color: "#155724",
            }}
          >
            ¡Tu pedido fue confirmado! Te enviaremos un email cuando sea despachado.
          </p>
        </div>
      )}

      {/* Back */}
      <Link
        href="/orders"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontFamily: "'Inter', sans-serif",
          fontSize: "12px",
          fontWeight: 300,
          color: "#9A9590",
          textDecoration: "none",
          marginBottom: "32px",
        }}
      >
        <ArrowLeft size={14} strokeWidth={1.5} />
        Volver a mis pedidos
      </Link>

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "40px",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "32px",
              fontWeight: 500,
              color: "#1A1A1A",
              marginBottom: "8px",
            }}
          >
            Pedido #{order.id.slice(-8).toUpperCase()}
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "#9A9590",
            }}
          >
            {new Date(order.createdAt).toLocaleDateString("es-AR", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <Badge variant={st.variant}>{st.label}</Badge>
      </div>

      {/* Items */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #EDE9E3",
          marginBottom: "24px",
          overflow: "hidden",
        }}
      >
        {order.items.map((item, i) => {
          const images = parseImages(item.product.images);
          return (
            <div key={item.id}>
              {i > 0 && <div style={{ borderTop: "1px solid #EDE9E3" }} />}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "72px 1fr",
                  gap: "16px",
                  padding: "20px 24px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "3/4",
                    backgroundColor: "#EDE9E3",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={images[0] ?? "/placeholder.jpg"}
                    alt={item.product.name}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="72px"
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        color: "#1A1A1A",
                        marginBottom: "4px",
                      }}
                    >
                      {item.product.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "12px",
                        fontWeight: 300,
                        color: "#9A9590",
                      }}
                    >
                      {item.product.category.name} · Cantidad: {item.quantity}
                    </p>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#1A1A1A",
                    }}
                  >
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Address + total */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
        className="order-bottom"
      >
        {order.address && (
          <div
            style={{
              backgroundColor: "#EDE9E3",
              padding: "24px",
            }}
          >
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
              Dirección de envío
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                color: "#2D2D2D",
                lineHeight: "1.7",
              }}
            >
              {order.address.street}
              <br />
              {order.address.city}, {order.address.state} {order.address.zipCode}
              <br />
              {order.address.country}
            </p>
          </div>
        )}

        <div
          style={{
            backgroundColor: "#1A1A1A",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#C8C4BF",
              marginBottom: "12px",
            }}
          >
            Total pagado
          </p>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "32px",
              fontWeight: 600,
              color: "#F8F5F0",
            }}
          >
            {formatPrice(order.total)}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .order-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
