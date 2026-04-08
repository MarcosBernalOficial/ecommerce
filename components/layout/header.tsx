"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, User, Search, Menu, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { useState, useEffect } from "react";

export function Header() {
  const { data: session } = useSession();
  const totalItems = useCart((s) => s.totalItems);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: scrolled ? "rgba(248,245,240,0.97)" : "#F8F5F0",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid #EDE9E3",
        transition: "all 0.3s ease",
      }}
    >
      {/* Announcement bar */}
      <div
        style={{
          backgroundColor: "#1A1A1A",
          color: "#F8F5F0",
          textAlign: "center",
          padding: "8px 16px",
          fontSize: "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
        }}
      >
        Envío gratis en compras mayores a $50.000 — Argentina
      </div>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#1A1A1A",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Nav links */}
        <nav style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {[
            { href: "/shop", label: "Colección" },
            { href: "/shop?category=mujer", label: "Mujer" },
            { href: "/shop?category=hombre", label: "Hombre" },
            { href: "/shop?category=accesorios", label: "Accesorios" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#1A1A1A",
                textDecoration: "none",
              }}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "28px",
            fontWeight: 600,
            color: "#1A1A1A",
            textDecoration: "none",
            letterSpacing: "0.04em",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          LUMIÈRE
        </Link>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link
            href="/shop"
            style={{ color: "#1A1A1A", display: "flex", alignItems: "center" }}
            aria-label="Buscar"
          >
            <Search size={20} strokeWidth={1.5} />
          </Link>

          {session ? (
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {session.user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  Admin
                </Link>
              )}
              <Link
                href="/orders"
                style={{ color: "#1A1A1A", display: "flex", alignItems: "center" }}
                aria-label="Mi cuenta"
              >
                <User size={20} strokeWidth={1.5} />
              </Link>
              <button
                onClick={() => signOut()}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  color: "#9A9590",
                  textTransform: "uppercase",
                }}
              >
                Salir
              </button>
            </div>
          ) : (
            <Link
              href="/auth/login"
              style={{ color: "#1A1A1A", display: "flex", alignItems: "center" }}
              aria-label="Iniciar sesión"
            >
              <User size={20} strokeWidth={1.5} />
            </Link>
          )}

          <Link
            href="/cart"
            style={{
              color: "#1A1A1A",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
            aria-label="Carrito"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {totalItems() > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "#1A1A1A",
                  color: "#F8F5F0",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {totalItems()}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: "#F8F5F0",
            borderTop: "1px solid #EDE9E3",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {[
            { href: "/shop", label: "Colección" },
            { href: "/shop?category=mujer", label: "Mujer" },
            { href: "/shop?category=hombre", label: "Hombre" },
            { href: "/shop?category=accesorios", label: "Accesorios" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#1A1A1A",
                textDecoration: "none",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          nav { display: none !important; }
        }
        .nav-link:hover { color: #C9A96E !important; }
      `}</style>
    </header>
  );
}
