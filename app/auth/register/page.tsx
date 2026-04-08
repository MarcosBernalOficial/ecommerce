"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Error al registrarse.");
    } else {
      router.push("/auth/login?registered=1");
    }
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        backgroundColor: "#F8F5F0",
      }}
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <Link
            href="/"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "32px",
              fontWeight: 600,
              color: "#1A1A1A",
              textDecoration: "none",
              letterSpacing: "0.04em",
            }}
          >
            LUMIÈRE
          </Link>
        </div>

        <div style={{ backgroundColor: "#FFFFFF", padding: "40px", border: "1px solid #EDE9E3" }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "24px",
              fontWeight: 500,
              color: "#1A1A1A",
              marginBottom: "8px",
            }}
          >
            Crear cuenta
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "#9A9590",
              marginBottom: "32px",
            }}
          >
            ¿Ya tenés cuenta?{" "}
            <Link
              href="/auth/login"
              style={{ color: "#1A1A1A", fontWeight: 400, textDecoration: "underline" }}
            >
              Iniciá sesión
            </Link>
          </p>

          {error && (
            <div
              style={{
                backgroundColor: "#F8D7DA",
                border: "1px solid #F5C6CB",
                padding: "12px 16px",
                marginBottom: "24px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#721C24",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <Input
              label="Nombre"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              autoComplete="name"
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              autoComplete="email"
            />
            <Input
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              autoComplete="new-password"
            />

            <Button
              type="submit"
              size="lg"
              variant="primary"
              loading={loading}
              style={{ width: "100%", marginTop: "8px" }}
            >
              Crear cuenta
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
