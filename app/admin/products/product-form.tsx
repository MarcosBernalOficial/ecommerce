"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Category {
  id: string;
  name: string;
}

interface ProductFormProps {
  categories: Category[];
  initialData?: {
    id: string;
    name: string;
    description: string;
    price: number;
    images: string;
    stock: number;
    featured: boolean;
    categoryId: string;
  };
}

export function ProductForm({ categories, initialData }: ProductFormProps) {
  const router = useRouter();
  const isEdit = !!initialData;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    price: initialData?.price?.toString() ?? "",
    images: initialData?.images ?? '["https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800"]',
    stock: initialData?.stock?.toString() ?? "0",
    featured: initialData?.featured ?? false,
    categoryId: initialData?.categoryId ?? categories[0]?.id ?? "",
  });

  function handleChange(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const body = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      images: form.images,
      stock: parseInt(form.stock),
      featured: form.featured,
      categoryId: form.categoryId,
    };

    const url = isEdit ? `/api/products/${initialData.id}` : "/api/products";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Error al guardar.");
    } else {
      router.push("/admin/products");
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div style={{ gridColumn: "1 / -1" }}>
          <Input
            label="Nombre del producto"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
            placeholder="Ej: Vestido midi negro"
          />
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <label
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A1A1A",
              display: "block",
              marginBottom: "6px",
            }}
          >
            Descripción
          </label>
          <textarea
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            required
            rows={4}
            placeholder="Descripción detallada del producto..."
            style={{
              width: "100%",
              padding: "12px 16px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #EDE9E3",
              outline: "none",
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              color: "#1A1A1A",
              resize: "vertical",
              borderRadius: "0",
            }}
          />
        </div>

        <Input
          label="Precio (ARS)"
          type="number"
          value={form.price}
          onChange={(e) => handleChange("price", e.target.value)}
          required
          min="0"
          step="0.01"
          placeholder="25000"
        />

        <Input
          label="Stock"
          type="number"
          value={form.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
          required
          min="0"
          placeholder="10"
        />

        <div style={{ gridColumn: "1 / -1" }}>
          <Input
            label="Imágenes (JSON array de URLs)"
            value={form.images}
            onChange={(e) => handleChange("images", e.target.value)}
            placeholder='["https://..."]'
          />
        </div>

        <div>
          <label
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A1A1A",
              display: "block",
              marginBottom: "6px",
            }}
          >
            Categoría
          </label>
          <select
            value={form.categoryId}
            onChange={(e) => handleChange("categoryId", e.target.value)}
            required
            style={{
              width: "100%",
              padding: "12px 16px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #EDE9E3",
              outline: "none",
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              color: "#1A1A1A",
              borderRadius: "0",
              cursor: "pointer",
            }}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            paddingTop: "20px",
          }}
        >
          <input
            type="checkbox"
            id="featured"
            checked={form.featured}
            onChange={(e) => handleChange("featured", e.target.checked)}
            style={{ width: "16px", height: "16px", cursor: "pointer" }}
          />
          <label
            htmlFor="featured"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "#1A1A1A",
              cursor: "pointer",
            }}
          >
            Producto destacado (aparece en la home)
          </label>
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
        <Button type="submit" size="md" variant="primary" loading={loading}>
          {isEdit ? "Guardar cambios" : "Crear producto"}
        </Button>
        <Button
          type="button"
          size="md"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
