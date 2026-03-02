import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";

const STATUS_FILTERS = [
  "NEW",
  "AWAITING_PHOTOS",
  "IN_PREVIEW",
  "AWAITING_APPROVAL",
  "IN_PRODUCTION",
  "SHIPPED",
  "DELIVERED",
  "REFUNDED",
  "CANCELED",
] as const;

export async function GET(request: Request) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  if (user.role === "ADMIN") {
    const orders = await prisma.order.findMany({
      where: status && STATUS_FILTERS.includes(status as (typeof STATUS_FILTERS)[number]) ? { status: status as never } : undefined,
      orderBy: { createdAt: "desc" },
      include: { items: true, uploads: true, previews: true },
    });

    return NextResponse.json({ orders });
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true, uploads: true, previews: true },
  });

  return NextResponse.json({ orders });
}
