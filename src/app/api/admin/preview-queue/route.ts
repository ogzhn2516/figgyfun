import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: {
      OR: [
        { status: "IN_PREVIEW" },
        { status: "AWAITING_APPROVAL" },
        { previews: { some: { status: { in: ["PENDING", "SENT"] } } } },
      ],
    },
    include: {
      uploads: true,
      previews: { orderBy: { createdAt: "desc" } },
      items: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}
