import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ui/product-card";
import { CategoryCard } from "@/components/ui/category-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { featured: true, stock: { gt: 0 } },
    include: { category: true },
    take: 4,
    orderBy: { createdAt: "desc" },
  });
}

async function getCategories() {
  return prisma.category.findMany();
}

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          height: "90vh",
          minHeight: "600px",
          backgroundColor: "#1A1A1A",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
        }}
      >
        {/* Background gradient pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 40%, #1A1A1A 100%)",
          }}
        />

        {/* Decorative lines */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            right: "8%",
            width: "1px",
            height: "200px",
            backgroundColor: "rgba(201,169,110,0.4)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "5%",
            width: "80px",
            height: "1px",
            backgroundColor: "rgba(201,169,110,0.4)",
          }}
        />

        {/* Hero text */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: "0 48px 80px",
            maxWidth: "900px",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginBottom: "24px",
            }}
          >
            Colección 2026 — Buenos Aires
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 500,
              color: "#F8F5F0",
              lineHeight: "1.05",
              letterSpacing: "-0.02em",
              marginBottom: "32px",
            }}
          >
            El arte de
            <br />
            <em style={{ fontStyle: "italic", color: "#C9A96E" }}>vestir</em>
            <br />
            bien.
          </h1>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <Link href="/shop">
              <Button
                size="lg"
                variant="accent"
                style={{ borderRadius: "0" }}
              >
                Ver colección
                <ArrowRight size={16} strokeWidth={1.5} />
              </Button>
            </Link>
            <Link href="/shop">
              <Button
                size="lg"
                variant="ghost"
                style={{ color: "#C8C4BF", borderRadius: "0" }}
              >
                Explorar
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            right: "40px",
            bottom: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "1px",
              height: "60px",
              backgroundColor: "rgba(248,245,240,0.3)",
            }}
          />
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(248,245,240,0.4)",
              writingMode: "vertical-rl",
            }}
          >
            Scroll
          </p>
        </div>
      </section>

      {/* Categories strip */}
      {categories.length > 0 && (
        <section
          style={{
            backgroundColor: "#F8F5F0",
            padding: "64px 48px",
          }}
        >
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${Math.min(categories.length, 4)}, 1fr)`,
                gap: "2px",
              }}
              className="category-grid"
            >
              {categories.map((cat) => (
                <CategoryCard key={cat.id} name={cat.name} slug={cat.slug} />
              ))}
            </div>
          </div>

          <style>{`
            @media (max-width: 768px) {
              .category-grid { grid-template-columns: 1fr 1fr !important; }
            }
            @media (max-width: 480px) {
              .category-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </section>
      )}

      {/* Featured products */}
      {featured.length > 0 && (
        <section
          style={{
            padding: "80px 48px",
            backgroundColor: "#F8F5F0",
          }}
        >
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            {/* Section header */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: "48px",
              }}
            >
              <div>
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
                  Selección
                </p>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(28px, 4vw, 40px)",
                    fontWeight: 500,
                    color: "#1A1A1A",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Piezas destacadas
                </h2>
              </div>
              <Link href="/shop">
                <Button variant="ghost" style={{ color: "#1A1A1A", gap: "8px" }}>
                  Ver todo
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Button>
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "24px",
              }}
              className="products-grid"
            >
              {featured.map((p) => (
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
          </div>

          <style>{`
            @media (max-width: 1024px) {
              .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
            @media (max-width: 480px) {
              .products-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </section>
      )}

      {/* Editorial banner */}
      <section
        style={{
          backgroundColor: "#EDE9E3",
          padding: "80px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#9A9590",
              marginBottom: "20px",
            }}
          >
            Nuestra filosofía
          </p>
          <blockquote
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(22px, 3.5vw, 32px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#1A1A1A",
              lineHeight: "1.5",
              marginBottom: "32px",
            }}
          >
            "La moda es la armadura para sobrevivir la realidad cotidiana."
          </blockquote>
          <Link href="/shop">
            <Button variant="outline" size="lg">
              Descubrir la colección
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
