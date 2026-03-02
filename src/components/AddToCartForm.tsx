"use client";

import { useState } from "react";

type Option = {
  id: string;
  type: "STYLE" | "SIZE" | "FINISH" | "BASE" | "ADDON";
  name: string;
  priceDelta: string;
};

type Props = {
  productId: string;
  basePrice: number;
  options: Option[];
};

export function AddToCartForm({ productId, basePrice, options }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [selectedByType, setSelectedByType] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<string>("");

  const grouped = options.reduce<Record<string, Option[]>>((acc, option) => {
    acc[option.type] = acc[option.type] ?? [];
    acc[option.type].push(option);
    return acc;
  }, {});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const selectedOptions = Object.values(selectedByType)
      .map((id) => options.find((opt) => opt.id === id))
      .filter((opt): opt is Option => Boolean(opt))
      .map((opt) => ({ type: opt.type, name: opt.name, priceDelta: Number(opt.priceDelta) }));

    const unitPrice = basePrice + selectedOptions.reduce((sum, opt) => sum + opt.priceDelta, 0);

    const response = await fetch("/api/cart/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity, selectedOptions, unitPrice }),
    });

    if (response.ok) {
      setStatus("Added to cart");
      return;
    }

    setStatus("Failed to add item");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 border p-4">
      {Object.entries(grouped).map(([type, typeOptions]) => (
        <div key={type}>
          <label className="block text-sm font-medium">{type}</label>
          <select
            className="w-full border p-2"
            value={selectedByType[type] ?? ""}
            onChange={(event) => setSelectedByType((prev) => ({ ...prev, [type]: event.target.value }))}
          >
            <option value="">Select</option>
            {typeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name} ({Number(option.priceDelta) >= 0 ? "+" : ""}
                {option.priceDelta})
              </option>
            ))}
          </select>
        </div>
      ))}

      <div>
        <label className="block text-sm font-medium">Quantity</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="w-full border p-2"
        />
      </div>

      <button type="submit" className="border px-3 py-2">
        Add to cart
      </button>
      {status ? <p className="text-sm">{status}</p> : null}
    </form>
  );
}
