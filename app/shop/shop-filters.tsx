"use client";

import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ShopFiltersProps {
  categories: Category[];
  activeCategory?: string;
  activeSort?: string;
}

const sortOptions = [
  { value: "newest", label: "Más nuevos" },
  { value: "oldest", label: "Más antiguos" },
  { value: "price_asc", label: "Menor precio" },
  { value: "price_desc", label: "Mayor precio" },
];

export function ShopFilters({
  categories,
  activeCategory,
  activeSort,
}: ShopFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");

  function buildUrl(updates: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    return `${pathname}?${params.toString()}`;
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(buildUrl({ q: search }));
  }

  return (
    <aside>
      {/* Search */}
      <form onSubmit={handleSearch} style={{ marginBottom: "32px" }}>
        <div style={{ position: "relative" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar..."
            style={{
              width: "100%",
              padding: "10px 40px 10px 14px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #EDE9E3",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "#1A1A1A",
              outline: "none",
              borderRadius: "0",
            }}
          />
          <button
            type="submit"
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9A9590",
            }}
          >
            <Search size={16} strokeWidth={1.5} />
          </button>
        </div>
      </form>

      {/* Categories */}
      <div style={{ marginBottom: "32px" }}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#1A1A1A",
            marginBottom: "16px",
          }}
        >
          Categorías
        </p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
          <li>
            <Link
              href="/shop"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: !activeCategory ? 500 : 300,
                color: !activeCategory ? "#1A1A1A" : "#9A9590",
                textDecoration: "none",
                borderBottom: !activeCategory ? "1px solid #1A1A1A" : "none",
                paddingBottom: "2px",
              }}
            >
              Todo
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/shop?category=${cat.slug}`}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  fontWeight: activeCategory === cat.slug ? 500 : 300,
                  color: activeCategory === cat.slug ? "#1A1A1A" : "#9A9590",
                  textDecoration: "none",
                  borderBottom:
                    activeCategory === cat.slug ? "1px solid #1A1A1A" : "none",
                  paddingBottom: "2px",
                }}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Sort */}
      <div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#1A1A1A",
            marginBottom: "16px",
          }}
        >
          Ordenar
        </p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
          {sortOptions.map((opt) => (
            <li key={opt.value}>
              <Link
                href={buildUrl({ sort: opt.value })}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  fontWeight: (activeSort ?? "newest") === opt.value ? 500 : 300,
                  color:
                    (activeSort ?? "newest") === opt.value
                      ? "#1A1A1A"
                      : "#9A9590",
                  textDecoration: "none",
                }}
              >
                {opt.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
