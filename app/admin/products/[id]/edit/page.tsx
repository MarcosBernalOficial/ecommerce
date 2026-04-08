import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "../../product-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin — Editar producto" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany(),
  ]);

  if (!product) notFound();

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
        Editar producto
      </h1>
      <div style={{ maxWidth: "700px" }}>
        <ProductForm categories={categories} initialData={product} />
      </div>
    </div>
  );
}
