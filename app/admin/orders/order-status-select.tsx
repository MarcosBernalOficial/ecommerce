"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const statuses = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];
const statusLabels: Record<string, string> = {
  PENDING: "Pendiente",
  PAID: "Pagado",
  SHIPPED: "Enviado",
  DELIVERED: "Entregado",
  CANCELLED: "Cancelado",
};
const statusColors: Record<string, string> = {
  PENDING: "#856404",
  PAID: "#155724",
  SHIPPED: "#0c5460",
  DELIVERED: "#155724",
  CANCELLED: "#721C24",
};

export function OrderStatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  async function handleChange(newStatus: string) {
    setLoading(true);
    setStatus(newStatus);
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value)}
      disabled={loading}
      style={{
        padding: "4px 8px",
        backgroundColor: "transparent",
        border: "none",
        fontFamily: "'Inter', sans-serif",
        fontSize: "11px",
        fontWeight: 500,
        color: statusColors[status] ?? "#1A1A1A",
        cursor: "pointer",
        outline: "none",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {statusLabels[s]}
        </option>
      ))}
    </select>
  );
}
