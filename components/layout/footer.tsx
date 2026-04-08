import Link from "next/link";
import { Share2, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1A1A1A",
        color: "#F8F5F0",
        paddingTop: "64px",
        paddingBottom: "32px",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "48px",
            paddingBottom: "48px",
            borderBottom: "1px solid #2D2D2D",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.04em",
                marginBottom: "16px",
              }}
            >
              LUMIÈRE
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                color: "#9A9590",
                lineHeight: "1.7",
                maxWidth: "280px",
              }}
            >
              Moda de autor con identidad propia. Diseño contemporáneo para
              quienes eligen vivir con estilo e intención.
            </p>
            <div
              style={{
                display: "flex",
                gap: "16px",
                marginTop: "24px",
              }}
            >
              <a
                href="#"
                style={{ color: "#9A9590" }}
                aria-label="Instagram"
              >
                <Share2 size={18} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                style={{ color: "#9A9590" }}
                aria-label="Web"
              >
                <Globe size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Colección */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "20px",
                color: "#C8C4BF",
              }}
            >
              Colección
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {["Mujer", "Hombre", "Accesorios", "Novedades"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/shop?category=${item.toLowerCase()}`}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      color: "#9A9590",
                      textDecoration: "none",
                    }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "20px",
                color: "#C8C4BF",
              }}
            >
              Ayuda
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Envíos y devoluciones", href: "#" },
                { label: "Guía de talles", href: "#" },
                { label: "FAQ", href: "#" },
                { label: "Contacto", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      color: "#9A9590",
                      textDecoration: "none",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "20px",
                color: "#C8C4BF",
              }}
            >
              Newsletter
            </h4>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                color: "#9A9590",
                marginBottom: "16px",
                lineHeight: "1.6",
              }}
            >
              Accedé primero a las nuevas colecciones y ofertas exclusivas.
            </p>
            <div style={{ display: "flex", gap: "0" }}>
              <input
                type="email"
                placeholder="Tu email"
                style={{
                  flex: 1,
                  backgroundColor: "#2D2D2D",
                  border: "none",
                  padding: "10px 14px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  color: "#F8F5F0",
                  outline: "none",
                }}
              />
              <button
                style={{
                  backgroundColor: "#C9A96E",
                  color: "#1A1A1A",
                  border: "none",
                  padding: "10px 16px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
          }}
          className="footer-bottom"
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              color: "#9A9590",
            }}
          >
            © 2026 Lumière. Todos los derechos reservados.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 300,
              color: "#9A9590",
            }}
          >
            Buenos Aires, Argentina
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
