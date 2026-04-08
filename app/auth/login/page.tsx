"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Metadata } from "next";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Email o contraseña incorrectos.");
    } else {
      router.push("/");
      router.refresh();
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
        {/* Logo */}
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
            Iniciar sesión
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
            ¿No tenés cuenta?{" "}
            <Link
              href="/auth/register"
              style={{ color: "#1A1A1A", fontWeight: 400, textDecoration: "underline" }}
            >
              Registrate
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
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />

            <Button
              type="submit"
              size="lg"
              variant="primary"
              loading={loading}
              style={{ width: "100%", marginTop: "8px" }}
            >
              Ingresar
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
