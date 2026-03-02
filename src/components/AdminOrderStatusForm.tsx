"use client";

import { useState } from "react";

type Props = { orderId: string; currentStatus: string; currentNote?: string | null };

const statuses = ["NEW", "AWAITING_PHOTOS", "IN_PREVIEW", "AWAITING_APPROVAL", "IN_PRODUCTION", "SHIPPED", "DELIVERED", "REFUNDED", "CANCELED"];

export function AdminOrderStatusForm({ orderId, currentStatus, currentNote }: Props) {
  const [status, setStatus] = useState(currentStatus);
  const [note, setNote] = useState(currentNote ?? "");
  const [message, setMessage] = useState("");

  async function save() {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, internalNote: note }),
    });

    setMessage(res.ok ? "Saved" : "Save failed");
  }

  return (
    <div className="space-y-2 border p-4">
      <select className="w-full border p-2" value={status} onChange={(e) => setStatus(e.target.value)}>
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <textarea className="w-full border p-2" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Internal note" />
      <button className="border px-3 py-2" onClick={save}>
        Update status
      </button>
      {message ? <p>{message}</p> : null}
    </div>
  );
}
