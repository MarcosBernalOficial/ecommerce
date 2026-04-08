import { prisma } from "@/lib/prisma";
import { ProductForm } from "../product-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Nuevo producto" };

export default async function NewProductPage() {
  const categories = await prisma.category.findMany();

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
        Nuevo producto
      </h1>
      <div style={{ maxWidth: "700px" }}>
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
