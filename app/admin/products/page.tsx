import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DeleteProductButton } from "./delete-button";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Productos" };

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "32px",
            fontWeight: 500,
            color: "#1A1A1A",
          }}
        >
          Productos
        </h1>
        <Link href="/admin/products/new">
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#1A1A1A",
              color: "#F8F5F0",
              border: "none",
              padding: "10px 20px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            <Plus size={16} strokeWidth={1.5} />
            Nuevo producto
          </button>
        </Link>
      </div>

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
              {["Nombre", "Categoría", "Precio", "Stock", "Destacado", "Acciones"].map((col) => (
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
            {products.map((product, i) => (
              <tr
                key={product.id}
                style={{
                  borderBottom:
                    i < products.length - 1 ? "1px solid #EDE9E3" : "none",
                }}
              >
                <td
                  style={{
                    padding: "14px 16px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 400,
                    color: "#1A1A1A",
                    maxWidth: "220px",
                  }}
                >
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      display: "block",
                    }}
                  >
                    {product.name}
                  </span>
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 300,
                    color: "#9A9590",
                  }}
                >
                  {product.category.name}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#1A1A1A",
                  }}
                >
                  {formatPrice(product.price)}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: product.stock === 0 ? "#C0392B" : "#1A1A1A",
                  }}
                >
                  {product.stock}
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span
                    style={{
                      display: "inline-block",
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: product.featured ? "#C9A96E" : "#EDE9E3",
                    }}
                  />
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <button
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#9A9590",
                          display: "flex",
                          alignItems: "center",
                        }}
                        title="Editar"
                      >
                        <Pencil size={14} strokeWidth={1.5} />
                      </button>
                    </Link>
                    <DeleteProductButton productId={product.id} productName={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div style={{ padding: "48px", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 300,
                color: "#9A9590",
              }}
            >
              No hay productos todavía. ¡Creá el primero!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
