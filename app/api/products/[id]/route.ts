import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!product) return NextResponse.json({ error: "No encontrado." }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(req: Request, { params }: Params) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const { id } = await params;
  const { name, description, price, images, stock, featured, categoryId } = await req.json();

  try {
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "No encontrado." }, { status: 404 });

    let slug = existing.slug;
    if (name && name !== existing.name) {
      slug = slugify(name);
      const conflict = await prisma.product.findFirst({
        where: { slug, id: { not: id } },
      });
      if (conflict) slug = `${slug}-${Date.now()}`;
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(name ? { name, slug } : {}),
        ...(description ? { description } : {}),
        ...(price !== undefined ? { price: parseFloat(price) } : {}),
        ...(images ? { images } : {}),
        ...(stock !== undefined ? { stock: parseInt(stock) } : {}),
        ...(featured !== undefined ? { featured } : {}),
        ...(categoryId ? { categoryId } : {}),
      },
    });

    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Error al actualizar." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const { id } = await params;
  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Error al eliminar." }, { status: 500 });
  }
}
