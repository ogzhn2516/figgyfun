import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

const operators = ["M. Jordan", "S. Williams", "T. Brady", "L. Hamilton"];

function stageFromStatus(status: string) {
  if (status === "IN_PRODUCTION") return { stage: "3D Printing", progress: 65, badge: "In Progress", badgeClass: "bg-blue-100 text-blue-700", icon: "smart_toy" };
  if (status === "AWAITING_APPROVAL" || status === "IN_PREVIEW") return { stage: "Quality Check", progress: 55, badge: "Review", badgeClass: "bg-amber-100 text-amber-700", icon: "visibility" };
  if (status === "SHIPPED") return { stage: "Packaging", progress: 95, badge: "Complete", badgeClass: "bg-green-100 text-green-700", icon: "rocket_launch" };
  if (status === "DELIVERED") return { stage: "Delivered", progress: 100, badge: "Complete", badgeClass: "bg-green-100 text-green-700", icon: "verified" };
  if (status === "NEW" || status === "AWAITING_PHOTOS") return { stage: "Intake", progress: 25, badge: "Review", badgeClass: "bg-amber-100 text-amber-700", icon: "inventory_2" };
  return { stage: "Assembly", progress: 40, badge: "In Progress", badgeClass: "bg-blue-100 text-blue-700", icon: "potted_plant" };
}

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  let productsCount = 0;
  let ordersCount = 0;
  let pendingPreviews = 0;
  let revenue = 0;
  let recentOrders: Array<{ id: string; status: string; items: Array<{ product: { name: string } }> }> = [];
  let dbUnavailable = false;

  try {
    const [productsCountResult, ordersCountResult, pendingPreviewsResult, monthlyRevenueResult, recentOrdersResult] = await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.preview.count({ where: { status: { in: ["PENDING", "SENT"] } } }),
      prisma.order.aggregate({ where: { createdAt: { gte: startOfMonth } }, _sum: { total: true } }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        include: { items: { include: { product: true } } },
        take: 4,
      }),
    ]);

    productsCount = productsCountResult;
    ordersCount = ordersCountResult;
    pendingPreviews = pendingPreviewsResult;
    revenue = Number(monthlyRevenueResult._sum.total ?? 0);
    recentOrders = recentOrdersResult.map((order) => ({
      id: order.id,
      status: order.status,
      items: order.items.map((item) => ({ product: { name: item.product.name } })),
    }));
  } catch {
    dbUnavailable = true;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background-light text-slate-900">
      <aside className="w-64 flex-shrink-0 bg-white border-r border-primary/10 flex flex-col justify-between p-6">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-full size-10 flex items-center justify-center text-white">
              <span className="material-symbols-outlined notranslate" translate="no">toys</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-black leading-none">FiggyFun</h1>
              <p className="text-primary text-xs font-medium uppercase tracking-wider">Admin Panel</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2" aria-label="Admin navigation">
            <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white font-medium" href="/admin">
              <span className="material-symbols-outlined notranslate" translate="no">dashboard</span>
              <span className="text-sm">Dashboard</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors" href="/admin/orders">
              <span className="material-symbols-outlined notranslate" translate="no">shopping_bag</span>
              <span className="text-sm font-medium">Orders</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors" href="/admin/products">
              <span className="material-symbols-outlined notranslate" translate="no">inventory_2</span>
              <span className="text-sm font-medium">Inventory</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors" href="/admin/subscription">
              <span className="material-symbols-outlined notranslate" translate="no">workspace_premium</span>
              <span className="text-sm font-medium">Subscription</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors" href="/admin/preview-queue">
              <span className="material-symbols-outlined notranslate" translate="no">visibility</span>
              <span className="text-sm font-medium">Production</span>
            </a>
          </nav>
        </div>

        <a href="/admin/products" className="flex items-center justify-center gap-2 bg-primary text-white rounded-xl py-3 px-4 font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95">
          <span className="material-symbols-outlined notranslate" translate="no">add_circle</span>
          <span>New Product</span>
        </a>
      </aside>

      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-20 border-b border-primary/5 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-bold">Dashboard Overview</h2>
            <div className="relative w-64 group hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-primary/60 group-focus-within:text-primary">
                <span className="material-symbols-outlined notranslate" translate="no">search</span>
              </div>
              <input className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/30 outline-none" placeholder="Search data..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:text-primary transition-colors relative">
              <span className="material-symbols-outlined notranslate" translate="no">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-[1px] bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="size-10 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
                <img alt="User Profile" className="size-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9Uhsr9ZkklMtSSK64ZrrI-yYCZj6Mu2zE6Qls6Aq2lxymLEOmrHqDBkRTClfSV0VYJClih2h1BCHWpGxOyMtQmYfUsBNE-5qR2PtP2rJEfANXjpUc_5K4r4aGMT3D8pzkuyG_RthIYuucv0bJjnPO244HwEoOsNvV5gasMG_m4XLh8oWIL5Oh3DwKT-EYlKzo2kAzlQVW4iMYm8Fdd1trgWz0SkfnD3wX-yPsl9ZmUEJfbg5g79CGX_V9HNRCkHeW6tm3j9oYXaJV" />
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-bold leading-none">{admin.name || "Admin"}</p>
                <p className="text-[10px] font-medium text-slate-500 uppercase tracking-tighter">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <h3 className="text-3xl font-black tracking-tight">Hi {admin.name || "Alex"}, Welcome back!</h3>
            <p className="text-slate-500">Here is what is happening with FiggyFun manufacturing today.</p>
          </div>

          {dbUnavailable ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
              Veritabani baglantisi kurulamadi. Dashboard verileri su anda yuklenemiyor.
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="custom-gradient-orders p-6 rounded-xl border border-primary/10 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-primary/20 text-primary rounded-xl"><span className="material-symbols-outlined text-2xl notranslate" translate="no">local_shipping</span></div>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">+12.5%</span>
              </div>
              <div><p className="text-sm font-medium text-slate-600">Total Orders</p><p className="text-3xl font-black">{ordersCount.toLocaleString()}</p></div>
            </div>
            <div className="custom-gradient-pending p-6 rounded-xl border border-primary/10 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><span className="material-symbols-outlined text-2xl notranslate" translate="no">visibility</span></div>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-orange-100 text-orange-700">+5.2%</span>
              </div>
              <div><p className="text-sm font-medium text-slate-600">Pending Previews</p><p className="text-3xl font-black">{pendingPreviews}</p></div>
            </div>
            <div className="custom-gradient-revenue p-6 rounded-xl border border-primary/10 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-green-100 text-green-600 rounded-xl"><span className="material-symbols-outlined text-2xl notranslate" translate="no">payments</span></div>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-red-100 text-red-700">-2.1%</span>
              </div>
              <div><p className="text-sm font-medium text-slate-600">Monthly Revenue</p><p className="text-3xl font-black">${revenue.toLocaleString()}</p></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-primary/5 flex flex-col">
              <div className="p-6 border-b border-primary/5 flex justify-between items-center">
                <h4 className="text-lg font-bold">Recent Production Queue</h4>
                <a href="/admin/orders" className="text-primary text-sm font-bold hover:underline">View All</a>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-slate-400 text-xs font-bold uppercase tracking-widest">
                      <th className="pb-4 px-2">Order ID</th>
                      <th className="pb-4 px-2">Toy Model</th>
                      <th className="pb-4 px-2">Stage</th>
                      <th className="pb-4 px-2">Operator</th>
                      <th className="pb-4 px-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/5">
                    {recentOrders.map((order, idx) => {
                      const meta = stageFromStatus(order.status);
                      const productName = order.items[0]?.product.name || "Custom Figure";
                      return (
                        <tr key={order.id} className="group hover:bg-slate-50 transition-colors">
                          <td className="py-4 px-2 text-sm font-bold text-slate-700">#{order.id.slice(-6).toUpperCase()}</td>
                          <td className="py-4 px-2">
                            <div className="flex items-center gap-3">
                              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined text-lg notranslate" translate="no">{meta.icon}</span></div>
                              <span className="text-sm font-medium">{productName}</span>
                            </div>
                          </td>
                          <td className="py-4 px-2">
                            <div className="flex flex-col gap-1">
                              <span className="text-xs font-medium text-slate-600">{meta.stage}</span>
                              <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="bg-primary h-full" style={{ width: `${meta.progress}%` }}></div></div>
                            </div>
                          </td>
                          <td className="py-4 px-2 text-sm text-slate-600">{operators[idx % operators.length]}</td>
                          <td className="py-4 px-2 text-right"><span className={`px-3 py-1 ${meta.badgeClass} text-[10px] font-bold rounded-full uppercase`}>{meta.badge}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-primary/5 flex flex-col gap-6">
                <div className="flex justify-between items-center"><h4 className="text-lg font-bold">Line Capacity</h4><span className="text-xs text-slate-400 font-medium">Last 7 Days</span></div>
                <div className="flex items-end justify-between h-40 px-2 gap-2">
                  {[60, 45, 80, 75, 95, 30, 25].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                      <div className="w-full bg-primary/20 rounded-t-lg group-hover:bg-primary transition-colors" style={{ height: `${h}%` }}></div>
                      <span className="text-[10px] text-slate-400 font-bold">{["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][i]}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-primary/5 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg"><span className="material-symbols-outlined text-sm notranslate" translate="no">trending_up</span></div>
                    <div className="flex flex-col"><p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Peak Efficiency</p><p className="text-sm font-bold">Friday, 9:00 AM</p></div>
                  </div>
                  <span className="text-primary font-black text-lg">95%</span>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg shadow-slate-900/10 flex flex-col gap-4">
                <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary notranslate" translate="no">auto_awesome</span><h4 className="font-bold">Needs your attention</h4></div>
                <p className="text-slate-400 text-sm">{pendingPreviews} custom orders are awaiting your final preview approval before shipping.</p>
                <a href="/admin/preview-queue" className="w-full py-3 bg-primary text-white font-bold rounded-xl text-sm hover:brightness-110 transition-all text-center">Review Now</a>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500">Products in catalog: {productsCount}</div>
        </div>
      </main>
    </div>
  );
}

