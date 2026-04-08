import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

  const where = session.user.role === "ADMIN" ? {} : { userId: session.user.id };
  const orders = await prisma.order.findMany({
    where,
    include: { items: { include: { product: true } }, address: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

  try {
    const { items, address, total } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "El carrito está vacío." }, { status: 400 });
    }

    // Verify products exist and have stock
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        return NextResponse.json({ error: `Producto no encontrado: ${item.productId}` }, { status: 400 });
      }
      if (product.stock < item.quantity) {
        return NextResponse.json({ error: `Sin stock suficiente para: ${product.name}` }, { status: 400 });
      }
    }

    // Create address
    const addr = await prisma.address.create({
      data: { ...address, userId: session.user.id },
    });

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        total,
        addressId: addr.id,
        status: "PENDING",
        items: {
          create: items.map((item: { productId: string; quantity: number; price: number }) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { items: true, address: true },
    });

    // Reduce stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Error al crear el pedido." }, { status: 500 });
  }
}
