import { NextResponse } from "next/server";
import { getOrCreateCart } from "@/lib/cart";

export async function GET() {
  const cart = await getOrCreateCart({ createSession: true });
  return NextResponse.json({ cart });
}
