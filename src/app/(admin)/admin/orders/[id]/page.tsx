import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { AdminOrderStatusForm } from "@/components/AdminOrderStatusForm";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }: Props) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { product: { include: { images: true } } } }, uploads: true, previews: true },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background-light p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Admin Order</p>
            <h1 className="text-3xl font-black mt-1">#{order.id.slice(-6).toUpperCase()}</h1>
          </div>
          <Link href="/admin/orders" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold hover:bg-slate-50">
            Back to Orders
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="font-bold">Items</h2>
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-lg bg-slate-100 overflow-hidden">
                    {item.product.images[0]?.url ? <img src={item.product.images[0].url} alt={item.product.name} className="size-full object-cover" /> : null}
                  </div>
                  <div>
                    <p className="font-bold">{item.product.name}</p>
                    <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-bold">${(Number(item.unitPrice) * item.quantity).toFixed(2)}</p>
              </div>
            ))}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
              <div><p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Email</p><p className="font-bold mt-1">{order.email}</p></div>
              <div><p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Phone</p><p className="font-bold mt-1">{order.phone}</p></div>
              <div><p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Total</p><p className="font-bold mt-1">${Number(order.total).toFixed(2)}</p></div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold mb-4">Update Status</h2>
            <AdminOrderStatusForm orderId={order.id} currentStatus={order.status} currentNote={order.internalNote} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold mb-4">Uploads</h2>
          {order.uploads.length ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {order.uploads.map((upload) => (
                <div key={upload.id} className="rounded-xl border border-slate-200 p-2">
                  <img src={upload.url} alt={upload.kind} className="h-24 w-full object-cover rounded-lg" />
                  <p className="mt-2 text-xs font-bold text-slate-600">{upload.kind}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No uploads yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
