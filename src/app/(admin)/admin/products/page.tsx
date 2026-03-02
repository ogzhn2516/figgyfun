import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { AdminProductsManager } from "@/components/AdminProductsManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="min-h-screen bg-background-light p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Manage Products</h1>
            <p className="text-slate-500 mt-1">Create, update and remove products from the catalog.</p>
          </div>
          <a href="/admin" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold hover:bg-slate-50">
            Back to Dashboard
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Total Products</p>
            <p className="mt-2 text-3xl font-black">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Active</p>
            <p className="mt-2 text-3xl font-black">{products.filter((p) => p.active).length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Inactive</p>
            <p className="mt-2 text-3xl font-black">{products.filter((p) => !p.active).length}</p>
          </div>
        </div>

        <AdminProductsManager products={products.map((p) => ({ ...p, basePrice: String(p.basePrice) }))} />
      </div>
    </div>
  );
}
