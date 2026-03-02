import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

type Context = { params: Promise<{ orderId: string }> };

const patchSchema = z.object({
  status: z.enum(["APPROVED", "CHANGES_REQUESTED"]),
  note: z.string().optional(),
});

export async function POST(request: Request, context: Context) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { orderId } = await context.params;
  const body = (await request.json().catch(() => ({}))) as { note?: string };

  const preview = await prisma.preview.create({
    data: {
      orderId,
      status: "SENT",
      note: body.note,
    },
  });

  await prisma.order.update({ where: { id: orderId }, data: { status: "AWAITING_APPROVAL" } });

  return NextResponse.json({ preview }, { status: 201 });
}

export async function PATCH(request: Request, context: Context) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { orderId } = await context.params;
  const parsed = patchSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const preview = await prisma.preview.create({
    data: {
      orderId,
      status: parsed.data.status,
      note: parsed.data.note,
    },
  });

  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: parsed.data.status === "APPROVED" ? "IN_PRODUCTION" : "IN_PREVIEW",
    },
  });

  return NextResponse.json({ preview });
}
