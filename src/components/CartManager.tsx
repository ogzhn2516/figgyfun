"use client";

import { useState } from "react";

type CartItem = {
  id: string;
  quantity: number;
  unitPrice: string;
  product: { name: string };
};

type Props = {
  items: CartItem[];
};

export function CartManager({ items }: Props) {
  const [localItems, setLocalItems] = useState(items);

  async function removeItem(id: string) {
    const res = await fetch(`/api/cart/items/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLocalItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  async function updateQty(id: string, quantity: number) {
    const res = await fetch(`/api/cart/items/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });

    if (res.ok) {
      setLocalItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
    }
  }

  return (
    <div className="space-y-3">
      {localItems.map((item) => (
        <div key={item.id} className="border p-3">
          <p>{item.product.name}</p>
          <p>Unit: ${Number(item.unitPrice).toFixed(2)}</p>
          <input
            className="border p-1"
            type="number"
            min={1}
            value={item.quantity}
            onChange={(event) => updateQty(item.id, Number(event.target.value))}
          />
          <button className="ml-2 border px-2 py-1" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
      {!localItems.length ? <p>Cart is empty.</p> : null}
    </div>
  );
}
