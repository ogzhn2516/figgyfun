import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/session";
import {
  getSubscriptionSettings,
  resetSubscriptionSettings,
  saveSubscriptionSettings,
} from "@/lib/subscription-settings";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await getSubscriptionSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const settings = await saveSubscriptionSettings(body);
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ error: "Invalid subscription settings payload." }, { status: 400 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  if (body?.action !== "reset") {
    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  }

  const settings = await resetSubscriptionSettings();
  return NextResponse.json({ settings });
}
