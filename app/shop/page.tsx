import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ui/product-card";
import { ShopFilters } from "./shop-filters";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Colección" };

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
    sort?: string;
    min?: string;
    max?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const { category, q, sort, min, max } = params;

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: {
        ...(category
          ? { category: { slug: category } }
          : {}),
        ...(q
          ? {
              OR: [
                { name: { contains: q } },
                { description: { contains: q } },
              ],
            }
          : {}),
        ...(min || max
          ? {
              price: {
                ...(min ? { gte: parseFloat(min) } : {}),
                ...(max ? { lte: parseFloat(max) } : {}),
              },
            }
          : {}),
      },
      include: { category: true },
      orderBy:
        sort === "price_asc"
          ? { price: "asc" }
          : sort === "price_desc"
          ? { price: "desc" }
          : sort === "oldest"
          ? { createdAt: "asc" }
          : { createdAt: "desc" },
    }),
    prisma.category.findMany(),
  ]);

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "48px 48px 80px",
      }}
    >
      {/* Page header */}
      <div style={{ marginBottom: "48px" }}>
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
          {q ? `Resultados para "${q}"` : "Lumière"}
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 500,
            color: "#1A1A1A",
            letterSpacing: "-0.01em",
          }}
        >
          {activeCategory ? activeCategory.name : q ? "Búsqueda" : "Colección"}
        </h1>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "48px" }}
        className="shop-layout"
      >
        {/* Filters sidebar */}
        <ShopFilters
          categories={categories}
          activeCategory={category}
          activeSort={sort}
        />

        {/* Products grid */}
        <div>
          {/* Count + sort bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "32px",
              paddingBottom: "16px",
              borderBottom: "1px solid #EDE9E3",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                color: "#9A9590",
              }}
            >
              {products.length} producto{products.length !== 1 ? "s" : ""}
            </p>
          </div>

          {products.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 20px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "24px",
                  color: "#1A1A1A",
                  marginBottom: "12px",
                }}
              >
                Sin resultados
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 300,
                  color: "#9A9590",
                }}
              >
                Probá con otros filtros o términos de búsqueda.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "32px 24px",
              }}
              className="products-grid"
            >
              {products.map((p) => (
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
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .shop-layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .products-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
