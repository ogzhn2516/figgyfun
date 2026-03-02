import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { PreviewActions } from "@/components/PreviewActions";

export const dynamic = "force-dynamic";

export default async function AdminPreviewQueuePage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const orders = await prisma.order.findMany({
    where: {
      OR: [{ status: "IN_PREVIEW" }, { status: "AWAITING_APPROVAL" }],
    },
    include: { previews: { orderBy: { createdAt: "desc" } }, uploads: true, items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-background-light p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Preview Queue</h1>
            <p className="text-slate-500 mt-1">Orders waiting for preview sending or approval decision.</p>
          </div>
          <a href="/admin/orders" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold hover:bg-slate-50">
            Go to Orders
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Queue Size</p>
            <p className="mt-2 text-3xl font-black">{orders.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Awaiting Approval</p>
            <p className="mt-2 text-3xl font-black">{orders.filter((o) => o.status === "AWAITING_APPROVAL").length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">In Preview</p>
            <p className="mt-2 text-3xl font-black">{orders.filter((o) => o.status === "IN_PREVIEW").length}</p>
          </div>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const title = order.items[0]?.product.name || "Custom Figure";
            return (
              <article key={order.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Order {order.id.slice(-6).toUpperCase()}</p>
                    <h2 className="text-xl font-bold mt-1">{title}</h2>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${order.status === "AWAITING_APPROVAL" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <p className="text-slate-600">Uploads: <span className="font-bold text-slate-900">{order.uploads.length}</span></p>
                  <p className="text-slate-600">Preview Records: <span className="font-bold text-slate-900">{order.previews.length}</span></p>
                  <p className="text-slate-600">Created: <span className="font-bold text-slate-900">{new Date(order.createdAt).toLocaleDateString()}</span></p>
                </div>

                <PreviewActions orderId={order.id} />
              </article>
            );
          })}

          {!orders.length ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 font-medium">No preview items.</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
