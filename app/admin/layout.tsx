import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, BarChart3 } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") redirect("/");

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Productos", icon: Package },
    { href: "/admin/orders", label: "Pedidos", icon: ShoppingCart },
  ];

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 120px)" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          backgroundColor: "#1A1A1A",
          padding: "32px 0",
          flexShrink: 0,
        }}
      >
        <div style={{ padding: "0 24px 32px", borderBottom: "1px solid #2D2D2D" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginBottom: "4px",
            }}
          >
            Panel de
          </p>
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "20px",
              fontWeight: 500,
              color: "#F8F5F0",
            }}
          >
            Administración
          </p>
        </div>

        <nav style={{ padding: "24px 0" }}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 24px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                color: "#C8C4BF",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              className="admin-nav-link"
            >
              <item.icon size={16} strokeWidth={1.5} />
              {item.label}
            </Link>
          ))}
        </nav>

        <style>{`
          .admin-nav-link:hover {
            color: #F8F5F0 !important;
            background-color: rgba(248,245,240,0.05);
          }
        `}</style>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, backgroundColor: "#F8F5F0", padding: "40px 48px", overflow: "auto" }}>
        {children}
      </main>
    </div>
  );
}
