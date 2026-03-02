import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getOrCreateCart } from "@/lib/cart";
import { checkoutSchema } from "@/lib/validation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const cart = await getOrCreateCart({ createSession: true });
  if (!cart.items.length) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const session = await getServerSession(authOptions);
  const subtotal = cart.items.reduce((acc, item) => acc + Number(item.unitPrice) * item.quantity, 0);
  const shipping = parsed.data.shipping;
  const total = subtotal + shipping;

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        userId: session?.user?.id,
        email: parsed.data.email,
        phone: parsed.data.phone,
        status: parsed.data.directCreateFlow ? "AWAITING_PHOTOS" : "NEW",
        subtotal,
        shipping,
        total,
        items: {
          create: cart.items.map((item) => ({
            product: { connect: { id: item.productId } },
            quantity: item.quantity,
            selectedOptions: (item.selectedOptions ?? []) as Prisma.InputJsonValue,
            unitPrice: item.unitPrice,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    await tx.address.create({
      data: {
        userId: session?.user?.id,
        orderId: created.id,
        ...parsed.data.address,
      },
    });

    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

    return created;
  });

  return NextResponse.json({ order, payment: { provider: "placeholder", status: "pending" } }, { status: 201 });
}
