import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { productCreateSchema } from "@/lib/validation";
import { requireAdmin } from "@/lib/session";

export async function GET() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      options: true,
    },
  });

  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = productCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const created = await prisma.product.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description,
        basePrice: parsed.data.basePrice,
        active: parsed.data.active,
        images: { create: parsed.data.images },
        options: { create: parsed.data.options },
      },
      include: { images: true, options: true },
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
