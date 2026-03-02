"use client";

import { useState } from "react";

type Props = {
  defaultEmail?: string;
};

export function CheckoutForm({ defaultEmail }: Props) {
  const [status, setStatus] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      shipping: Number(formData.get("shipping") || 0),
      address: {
        line1: String(formData.get("line1") || ""),
        line2: String(formData.get("line2") || ""),
        city: String(formData.get("city") || ""),
        state: String(formData.get("state") || ""),
        zip: String(formData.get("zip") || ""),
        country: String(formData.get("country") || ""),
      },
    };

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setStatus("Checkout failed");
      return;
    }

    const data = await res.json();
    setStatus(`Order created: ${data.order.id}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2 border p-4">
      <input name="email" className="w-full border p-2" defaultValue={defaultEmail} placeholder="Email" />
      <input name="phone" className="w-full border p-2" placeholder="Phone" />
      <input name="line1" className="w-full border p-2" placeholder="Address line 1" />
      <input name="line2" className="w-full border p-2" placeholder="Address line 2" />
      <input name="city" className="w-full border p-2" placeholder="City" />
      <input name="state" className="w-full border p-2" placeholder="State" />
      <input name="zip" className="w-full border p-2" placeholder="ZIP" />
      <input name="country" className="w-full border p-2" placeholder="Country" defaultValue="US" />
      <input name="shipping" type="number" className="w-full border p-2" placeholder="Shipping" defaultValue={0} />
      <button className="border px-3 py-2" type="submit">
        Submit checkout
      </button>
      {status ? <p>{status}</p> : null}
    </form>
  );
}
