import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

type Props = { searchParams: Promise<{ status?: string }> };

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  AWAITING_PHOTOS: "Awaiting Photos",
  IN_PREVIEW: "In Preview",
  AWAITING_APPROVAL: "In Preview",
  IN_PRODUCTION: "In Production",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  NEW: "New",
};

const STATUS_CHIP: Record<string, string> = {
  AWAITING_PHOTOS: "bg-amber-100 text-amber-700",
  IN_PREVIEW: "bg-purple-100 text-purple-700",
  AWAITING_APPROVAL: "bg-purple-100 text-purple-700",
  IN_PRODUCTION: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-green-100 text-green-700",
  DELIVERED: "bg-green-100 text-green-700",
  NEW: "bg-slate-100 text-slate-700",
};

function initialsFromEmail(email: string) {
  const base = email.split("@")[0] || "US";
  const parts = base.split(/[._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return base.slice(0, 2).toUpperCase();
}

export default async function AdminOrdersPage({ searchParams }: Props) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const params = await searchParams;
  const statusFilter = params.status;

  const [orders, totalOrders, awaitingPhotos, inPreview, inProduction] = await Promise.all([
    prisma.order.findMany({
      where: statusFilter ? { status: statusFilter as never } : undefined,
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.order.count(),
    prisma.order.count({ where: { status: "AWAITING_PHOTOS" } }),
    prisma.order.count({ where: { status: { in: ["IN_PREVIEW", "AWAITING_APPROVAL"] } } }),
    prisma.order.count({ where: { status: "IN_PRODUCTION" } }),
  ]);

  const filterTabs = [
    { label: "All Orders", value: "", active: !statusFilter },
    { label: "Awaiting Photos", value: "AWAITING_PHOTOS", active: statusFilter === "AWAITING_PHOTOS" },
    { label: "In Preview", value: "IN_PREVIEW", active: statusFilter === "IN_PREVIEW" || statusFilter === "AWAITING_APPROVAL" },
    { label: "In Production", value: "IN_PRODUCTION", active: statusFilter === "IN_PRODUCTION" },
    { label: "Shipped", value: "SHIPPED", active: statusFilter === "SHIPPED" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-light text-slate-900 font-display">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-[#00ced1]/20 flex items-center justify-center rounded-lg text-[#00ced1]">
            <span className="material-symbols-outlined notranslate" translate="no">toys</span>
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight">FiggyFun</h2>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Toy Brand Admin</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin">
            <span className="material-symbols-outlined notranslate" translate="no">dashboard</span>
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 bg-[#00ced1] text-white rounded-xl transition-colors" href="/admin/orders">
            <span className="material-symbols-outlined notranslate" translate="no">shopping_cart</span>
            <span className="font-medium">Orders</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin/products">
            <span className="material-symbols-outlined notranslate" translate="no">inventory_2</span>
            <span className="font-medium">Inventory</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin/subscription">
            <span className="material-symbols-outlined notranslate" translate="no">workspace_premium</span>
            <span className="font-medium">Subscription</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin/preview-queue">
            <span className="material-symbols-outlined notranslate" translate="no">group</span>
            <span className="font-medium">Customers</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin/preview-queue">
            <span className="material-symbols-outlined notranslate" translate="no">monitoring</span>
            <span className="font-medium">Analytics</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Link className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors" href="/admin">
            <span className="material-symbols-outlined notranslate" translate="no">settings</span>
            <span className="font-medium">Settings</span>
          </Link>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl notranslate" translate="no">search</span>
              <input className="w-full bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 focus:ring-2 focus:ring-[#00ced1] text-sm" placeholder="Search orders, customers..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 relative">
              <span className="material-symbols-outlined notranslate" translate="no">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold">{admin.name || "Admin User"}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Senior Manager</p>
              </div>
              <div className="size-10 rounded-full bg-[#00ced1]/20 overflow-hidden">
                <img className="size-full object-cover" alt="Admin user profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAr5gwBMFkL23OsDrS_KWSMSHjxWE5BVH7CSDt9GXZxfu3eEI26l4-heu8FbAb6AGHNQwley-mk1rmdNdB6lN-fNr2UhnCE-7z8BVCG6MOHPVP7IDiVXQHyuyjnNtE_zBYOPcdPkWJ6t1muZ38X-MSizn8sU-mnBhhD_TkXZ54mIJgGZsRk9AKGxg2pseJb1Tgdyzxtli5WZ4FgAnNmrJse3IiqbEyZtizTJopwvao0LzatcOzkd9ajYRWPm3pa3yIwPWnV1NO1_KvY" />
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-background-light">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Manage Orders</h1>
                <p className="text-slate-500 mt-1">Track and update toy production statuses in real-time.</p>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-2.5 bg-[#00ced1] hover:bg-[#00ced1]/90 text-white font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-[#00ced1]/20">
                  <span className="material-symbols-outlined text-xl notranslate" translate="no">add</span>
                  New Order
                </button>
                <button className="px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-xl flex items-center gap-2 border border-slate-200 transition-all">
                  <span className="material-symbols-outlined text-xl notranslate" translate="no">ios_share</span>
                  Export
                </button>
              </div>
            </div>

            <div className="bg-white p-2 rounded-2xl border border-slate-200 flex gap-1 overflow-x-auto">
              {filterTabs.map((tab) => (
                <Link
                  key={tab.label}
                  href={tab.value ? `/admin/orders?status=${tab.value}` : "/admin/orders"}
                  className={`px-5 py-2.5 font-bold rounded-xl flex-1 text-sm text-center min-w-max ${tab.active ? "bg-[#00ced1]/10 text-[#00ced1]" : "text-slate-500 hover:bg-slate-50"}`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => {
                    const statusLabel = STATUS_LABELS[order.status] || order.status;
                    const statusChip = STATUS_CHIP[order.status] || "bg-slate-100 text-slate-700";
                    const actionLabel =
                      order.status === "AWAITING_PHOTOS"
                        ? "Message Customer"
                        : order.status === "IN_PREVIEW" || order.status === "AWAITING_APPROVAL"
                          ? "Approve Preview"
                          : order.status === "SHIPPED"
                            ? "Track Shipping"
                            : "View Details";

                    return (
                      <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5"><span className="font-bold">#{order.id.slice(-4).toUpperCase()}</span></td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">{initialsFromEmail(order.email)}</div>
                            <span className="text-sm font-medium">{order.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5"><span className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}</span></td>
                        <td className="px-6 py-5"><span className={`px-3 py-1 ${statusChip} rounded-full text-xs font-bold`}>{statusLabel}</span></td>
                        <td className="px-6 py-5 text-right font-bold">${Number(order.total).toFixed(2)}</td>
                        <td className="px-6 py-5 text-right">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className={
                              actionLabel === "Approve Preview"
                                ? "bg-[#00ced1] hover:bg-[#00ced1]/90 text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-all shadow-sm"
                                : actionLabel === "Message Customer"
                                  ? "text-[#00ced1] hover:bg-[#00ced1]/10 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors"
                                  : "text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors"
                            }
                          >
                            {actionLabel}
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                <p className="text-xs text-slate-500 font-medium">Showing {orders.length} of {totalOrders} orders</p>
                <div className="flex items-center gap-2">
                  <button className="size-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white transition-colors"><span className="material-symbols-outlined text-lg notranslate" translate="no">chevron_left</span></button>
                  <button className="size-8 flex items-center justify-center rounded-lg bg-[#00ced1] text-white font-bold text-xs">1</button>
                  <button className="size-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white transition-colors font-bold text-xs">2</button>
                  <button className="size-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white transition-colors font-bold text-xs">3</button>
                  <button className="size-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-white transition-colors"><span className="material-symbols-outlined text-lg notranslate" translate="no">chevron_right</span></button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="size-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center"><span className="material-symbols-outlined text-2xl notranslate" translate="no">photo_camera</span></div>
                <div><p className="text-sm font-medium text-slate-500">Awaiting Photos</p><p className="text-2xl font-black">{awaitingPhotos}</p></div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="size-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center"><span className="material-symbols-outlined text-2xl notranslate" translate="no">visibility</span></div>
                <div><p className="text-sm font-medium text-slate-500">In Preview</p><p className="text-2xl font-black">{inPreview}</p></div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="size-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center"><span className="material-symbols-outlined text-2xl notranslate" translate="no">factory</span></div>
                <div><p className="text-sm font-medium text-slate-500">In Production</p><p className="text-2xl font-black">{inProduction}</p></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

