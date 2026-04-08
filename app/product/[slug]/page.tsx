import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductDetail } from "./product-detail";
import { ProductCard } from "@/components/ui/product-card";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Producto no encontrado" };
  return { title: product.name };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      stock: { gt: 0 },
    },
    include: { category: true },
    take: 4,
  });

  return (
    <div style={{ backgroundColor: "#F8F5F0" }}>
      <ProductDetail product={product} />

      {/* Related products */}
      {related.length > 0 && (
        <section
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "80px 48px",
          }}
        >
          <div style={{ marginBottom: "40px" }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#9A9590",
                marginBottom: "8px",
              }}
            >
              También te puede gustar
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "28px",
                fontWeight: 500,
                color: "#1A1A1A",
              }}
            >
              {product.category.name}
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
            }}
            className="related-grid"
          >
            {related.map((p) => (
              <ProductCard
                key={p.id}
                id={p.id}
                name={p.name}
                slug={p.slug}
                price={p.price}
                images={p.images}
                categoryName={p.category.name}
                stock={p.stock}
                featured={p.featured}
              />
            ))}
          </div>

          <style>{`
            @media (max-width: 1024px) {
              .related-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
          `}</style>
        </section>
      )}
    </div>
  );
}
