import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cartUpdateItemSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  const { id } = await context.params;
  const parsed = cartUpdateItemSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await prisma.cartItem.update({
    where: { id },
    data: {
      quantity: parsed.data.quantity,
      selectedOptions: parsed.data.selectedOptions,
    },
  });

  return NextResponse.json({ item: updated });
}

export async function DELETE(_: Request, context: Context) {
  const { id } = await context.params;
  await prisma.cartItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
