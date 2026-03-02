import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { productUpdateSchema } from "@/lib/validation";
import { requireAdmin } from "@/lib/session";

type Context = { params: Promise<{ slug: string }> };

export async function GET(_: Request, context: Context) {
  const { slug } = await context.params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      options: true,
    },
  });

  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PATCH(request: Request, context: Context) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const parsed = productUpdateSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const existing = await prisma.product.findUnique({ where: { slug } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updated = await prisma.$transaction(async (tx) => {
    if (parsed.data.images) {
      await tx.productImage.deleteMany({ where: { productId: existing.id } });
    }
    if (parsed.data.options) {
      await tx.productOption.deleteMany({ where: { productId: existing.id } });
    }

    return tx.product.update({
      where: { id: existing.id },
      data: {
        ...parsed.data,
        images: parsed.data.images ? { create: parsed.data.images } : undefined,
        options: parsed.data.options ? { create: parsed.data.options } : undefined,
      },
      include: { images: true, options: true },
    });
  });

  return NextResponse.json({ product: updated });
}

export async function DELETE(_: Request, context: Context) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  await prisma.product.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
