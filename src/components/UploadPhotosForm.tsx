"use client";

import { useState } from "react";

const requiredKinds = ["FRONT", "THREE_QUARTER", "PROFILE"] as const;

export function UploadPhotosForm() {
  const [status, setStatus] = useState("");

  async function upload(kind: string, file: File) {
    const fd = new FormData();
    fd.append("kind", kind);
    fd.append("file", file);

    const res = await fetch("/api/uploads", { method: "POST", body: fd });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error || "Upload failed");
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Uploading...");

    const formData = new FormData(event.currentTarget);

    try {
      for (const kind of requiredKinds) {
        const file = formData.get(kind);
        if (!(file instanceof File) || !file.size) {
          throw new Error(`${kind} image is required`);
        }
        await upload(kind, file);
      }
      const extra = formData.get("EXTRA");
      if (extra instanceof File && extra.size) {
        await upload("EXTRA", extra);
      }
      setStatus("Photos uploaded.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2 border p-4">
      <label className="block">Front <input name="FRONT" type="file" accept="image/*" /></label>
      <label className="block">3/4 <input name="THREE_QUARTER" type="file" accept="image/*" /></label>
      <label className="block">Profile <input name="PROFILE" type="file" accept="image/*" /></label>
      <label className="block">Extra <input name="EXTRA" type="file" accept="image/*" /></label>
      <button className="border px-3 py-2" type="submit">Upload photos</button>
      {status ? <p>{status}</p> : null}
    </form>
  );
}
