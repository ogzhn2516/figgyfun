import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export function assertValidImage(file: File, maxSizeBytes: number) {
  if (!allowedMimeTypes.has(file.type)) {
    throw new Error("Unsupported file type. Use JPEG, PNG, or WEBP.");
  }
  if (file.size > maxSizeBytes) {
    throw new Error(`File too large. Max size is ${maxSizeBytes} bytes.`);
  }
}

export async function saveUploadToLocal(file: File) {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const filename = `${Date.now()}-${randomUUID()}.${ext}`;

  const uploadDir = join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, filename), bytes);

  return `/uploads/${filename}`;
}
