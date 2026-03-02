import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { saveUploadToLocal, assertValidImage } from "@/lib/upload";
import { uploadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const orderId = formData.get("orderId");
    const kind = formData.get("kind");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    const parsedMeta = uploadSchema.safeParse({
      orderId: typeof orderId === "string" ? orderId : undefined,
      kind,
    });
    if (!parsedMeta.success) {
      return NextResponse.json({ error: parsedMeta.error.flatten() }, { status: 400 });
    }

    const maxBytes = Number(process.env.UPLOAD_MAX_BYTES ?? "5242880");
    assertValidImage(file, maxBytes);
    const url = await saveUploadToLocal(file);

    const upload = await prisma.upload.create({
      data: {
        orderId: parsedMeta.data.orderId,
        userId: user.id,
        kind: parsedMeta.data.kind,
        url,
        mimeType: file.type,
        size: file.size,
      },
    });

    return NextResponse.json({ upload }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
