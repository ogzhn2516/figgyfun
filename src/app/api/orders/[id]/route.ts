import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";

type Context = { params: Promise<{ id: string }> };

const statusPatchSchema = z.object({
  status: z.enum(["NEW", "AWAITING_PHOTOS", "IN_PREVIEW", "AWAITING_APPROVAL", "IN_PRODUCTION", "SHIPPED", "DELIVERED", "REFUNDED", "CANCELED"]).optional(),
  internalNote: z.string().optional(),
});

export async function GET(_: Request, context: Context) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: true } }, uploads: true, previews: true, addresses: true },
  });

  if (!order) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (user.role !== "ADMIN" && order.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ order });
}

export async function PATCH(request: Request, context: Context) {
  const user = await requireUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const parsed = statusPatchSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const order = await prisma.order.update({
    where: { id },
    data: {
      status: parsed.data.status,
      internalNote: parsed.data.internalNote,
    },
  });

  return NextResponse.json({ order });
}
