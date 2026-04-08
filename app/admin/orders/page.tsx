import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { OrderStatusSelect } from "./order-status-select";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Pedidos" };

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      items: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "32px",
          fontWeight: 500,
          color: "#1A1A1A",
          marginBottom: "32px",
        }}
      >
        Pedidos
      </h1>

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
              {["ID", "Cliente", "Artículos", "Total", "Estado", "Fecha"].map((col) => (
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
            {orders.map((order, i) => (
              <tr
                key={order.id}
                style={{
                  borderBottom:
                    i < orders.length - 1 ? "1px solid #EDE9E3" : "none",
                }}
              >
                <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 500, color: "#1A1A1A" }}>
                  #{order.id.slice(-8).toUpperCase()}
                </td>
                <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 300, color: "#2D2D2D" }}>
                  {order.user.name ?? order.user.email}
                </td>
                <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 300, color: "#9A9590" }}>
                  {order.items.length}
                </td>
                <td style={{ padding: "14px 16px", fontFamily: "'Playfair Display', Georgia, serif", fontSize: "15px", fontWeight: 500, color: "#1A1A1A" }}>
                  {formatPrice(order.total)}
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                </td>
                <td style={{ padding: "14px 16px", fontFamily: "'Inter', sans-serif", fontSize: "12px", fontWeight: 300, color: "#9A9590" }}>
                  {new Date(order.createdAt).toLocaleDateString("es-AR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div style={{ padding: "48px", textAlign: "center" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 300, color: "#9A9590" }}>
              Todavía no hay pedidos.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
