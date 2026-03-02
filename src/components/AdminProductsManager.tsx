"use client";

import { useState } from "react";

type Product = {
  id: string;
  name: string;
  slug: string;
  basePrice: string;
  active: boolean;
};

type Props = { products: Product[] };

export function AdminProductsManager({ products }: Props) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState<"" | "create" | "update" | "delete">("");

  async function createProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading("create");
    const fd = new FormData(event.currentTarget);

    const payload = {
      name: String(fd.get("name") || ""),
      slug: String(fd.get("slug") || ""),
      description: String(fd.get("description") || ""),
      basePrice: Number(fd.get("basePrice") || 0),
      active: true,
      images: [],
      options: [],
    };

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(res.ok ? "Product created. Refresh page." : "Failed to create product.");
    setLoading("");
  }

  async function deleteProduct(slug: string) {
    setLoading("delete");
    const res = await fetch(`/api/products/${slug}`, { method: "DELETE" });
    setStatus(res.ok ? "Product deleted. Refresh page." : "Delete failed.");
    setLoading("");
  }

  async function updateProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading("update");
    const fd = new FormData(event.currentTarget);
    const slug = String(fd.get("slug") || "");
    if (!slug) {
      setStatus("Slug is required for update.");
      setLoading("");
      return;
    }

    const name = String(fd.get("name") || "");
    const description = String(fd.get("description") || "");
    const basePriceRaw = String(fd.get("basePrice") || "");
    const payload: Record<string, unknown> = {
      active: String(fd.get("active") || "true") === "true",
    };

    if (name) payload.name = name;
    if (description) payload.description = description;
    if (basePriceRaw) payload.basePrice = Number(basePriceRaw);

    const res = await fetch(`/api/products/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(res.ok ? "Product updated. Refresh page." : "Update failed.");
    setLoading("");
  }

  return (
    <div className="space-y-6">
      <form onSubmit={createProduct} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="font-semibold">Create Product</h3>
        <input className="w-full border border-slate-200 rounded-xl p-3" name="name" placeholder="Name" />
        <input className="w-full border border-slate-200 rounded-xl p-3" name="slug" placeholder="Slug" />
        <textarea className="w-full border border-slate-200 rounded-xl p-3" name="description" placeholder="Description" />
        <input className="w-full border border-slate-200 rounded-xl p-3" name="basePrice" type="number" step="0.01" placeholder="Base price" />
        <button className="rounded-xl bg-[#00ced1] px-4 py-2 font-bold text-white disabled:opacity-60" disabled={loading !== ""} type="submit">
          {loading === "create" ? "Creating..." : "Create"}
        </button>
      </form>

      <form onSubmit={updateProduct} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="font-semibold">Update Product</h3>
        <input className="w-full border border-slate-200 rounded-xl p-3" name="slug" placeholder="Existing slug" />
        <input className="w-full border border-slate-200 rounded-xl p-3" name="name" placeholder="New name" />
        <textarea className="w-full border border-slate-200 rounded-xl p-3" name="description" placeholder="New description" />
        <input className="w-full border border-slate-200 rounded-xl p-3" name="basePrice" type="number" step="0.01" placeholder="New base price" />
        <select className="w-full border border-slate-200 rounded-xl p-3" name="active" defaultValue="true">
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button className="rounded-xl bg-[#00ced1] px-4 py-2 font-bold text-white disabled:opacity-60" disabled={loading !== ""} type="submit">
          {loading === "update" ? "Updating..." : "Update"}
        </button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="font-semibold">Products</h3>
        {products.map((product) => (
          <div key={product.id} className="flex items-center justify-between border-b border-slate-100 py-3">
            <div>
              <p>{product.name}</p>
              <p className="text-sm">/{product.slug} - ${Number(product.basePrice).toFixed(2)}</p>
            </div>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 hover:bg-slate-50 disabled:opacity-60" disabled={loading !== ""} onClick={() => deleteProduct(product.slug)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {status ? <p className="text-sm font-medium text-slate-600">{status}</p> : null}
    </div>
  );
}
