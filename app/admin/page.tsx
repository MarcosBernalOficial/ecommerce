import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Package, ShoppingCart, Users, TrendingUp } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Dashboard" };

export default async function AdminDashboard() {
  const [
    totalProducts,
    totalOrders,
    totalUsers,
    paidOrders,
    recentOrders,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.findMany({
      where: { status: { in: ["PAID", "SHIPPED", "DELIVERED"] } },
      select: { total: true },
    }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true } } },
    }),
  ]);

  const revenue = paidOrders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    {
      label: "Ingresos totales",
      value: formatPrice(revenue),
      icon: TrendingUp,
      color: "#C9A96E",
    },
    {
      label: "Pedidos",
      value: totalOrders.toString(),
      icon: ShoppingCart,
      color: "#1A1A1A",
    },
    {
      label: "Productos",
      value: totalProducts.toString(),
      icon: Package,
      color: "#1A1A1A",
    },
    {
      label: "Usuarios",
      value: totalUsers.toString(),
      icon: Users,
      color: "#1A1A1A",
    },
  ];

  const statusLabel: Record<string, { label: string; color: string }> = {
    PENDING: { label: "Pendiente", color: "#856404" },
    PAID: { label: "Pagado", color: "#155724" },
    SHIPPED: { label: "Enviado", color: "#0c5460" },
    DELIVERED: { label: "Entregado", color: "#155724" },
    CANCELLED: { label: "Cancelado", color: "#721C24" },
  };

  return (
    <div>
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "32px",
          fontWeight: 500,
          color: "#1A1A1A",
          marginBottom: "40px",
        }}
      >
        Dashboard
      </h1>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          marginBottom: "48px",
        }}
        className="stats-grid"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #EDE9E3",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "16px",
              }}
            >
              <stat.icon size={20} strokeWidth={1.5} style={{ color: stat.color }} />
            </div>
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "28px",
                fontWeight: 600,
                color: "#1A1A1A",
                marginBottom: "4px",
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 300,
                color: "#9A9590",
                letterSpacing: "0.04em",
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "22px",
            fontWeight: 500,
            color: "#1A1A1A",
            marginBottom: "20px",
          }}
        >
          Pedidos recientes
        </h2>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #EDE9E3",
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #EDE9E3", backgroundColor: "#F8F5F0" }}>
                {["ID", "Cliente", "Total", "Estado", "Fecha"].map((col) => (
                  <th
                    key={col}
                    style={{
                      padding: "12px 16px",
                      textAlign: "left",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#9A9590",
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => {
                const st = statusLabel[order.status] ?? { label: order.status, color: "#1A1A1A" };
                return (
                  <tr
                    key={order.id}
                    style={{
                      borderBottom:
                        i < recentOrders.length - 1 ? "1px solid #EDE9E3" : "none",
                    }}
                  >
                    <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 500, color: "#1A1A1A" }}>
                      #{order.id.slice(-8).toUpperCase()}
                    </td>
                    <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 300, color: "#2D2D2D" }}>
                      {order.user.name ?? order.user.email}
                    </td>
                    <td style={{ padding: "14px 16px", fontFamily: "'Playfair Display', Georgia, serif", fontSize: "15px", fontWeight: 500, color: "#1A1A1A" }}>
                      {formatPrice(order.total)}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "11px",
                          fontWeight: 500,
                          color: st.color,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {st.label}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: "#9A9590" }}>
                      {new Date(order.createdAt).toLocaleDateString("es-AR")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
