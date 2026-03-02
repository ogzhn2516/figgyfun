"use client";

import { useState } from "react";

type Props = {
  orderId: string;
};

export function PreviewActions({ orderId }: Props) {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendPreview() {
    setLoading(true);
    const res = await fetch(`/api/admin/preview/${orderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note }),
    });
    setStatus(res.ok ? "Preview sent" : "Failed");
    setLoading(false);
  }

  async function decide(decision: "APPROVED" | "CHANGES_REQUESTED") {
    setLoading(true);
    const res = await fetch(`/api/admin/preview/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: decision, note }),
    });
    setStatus(res.ok ? `Preview ${decision}` : "Failed");
    setLoading(false);
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <textarea className="w-full border border-slate-200 rounded-xl p-3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note" />
      <div className="flex gap-2">
        <button className="rounded-lg bg-[#00ced1] px-3 py-2 text-sm font-bold text-white disabled:opacity-60" disabled={loading} onClick={sendPreview}>Send Preview</button>
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-60" disabled={loading} onClick={() => decide("APPROVED")}>Approve</button>
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold disabled:opacity-60" disabled={loading} onClick={() => decide("CHANGES_REQUESTED")}>Request Changes</button>
      </div>
      {status ? <p className="text-xs font-medium text-slate-600">{status}</p> : null}
    </div>
  );
}
