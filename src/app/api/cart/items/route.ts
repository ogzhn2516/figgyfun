import { NextResponse } from "next/server";
import { addCartItem } from "@/lib/cart";
import { cartAddItemSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = cartAddItemSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const item = await addCartItem(parsed.data);
  return NextResponse.json({ item }, { status: 201 });
}
