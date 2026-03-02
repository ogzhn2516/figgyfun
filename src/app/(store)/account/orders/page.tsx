import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AccountOrdersPage() {
  const user = await requireUser();
  if (!user) {
    redirect("/account/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: { include: { product: { include: { images: true } } } } },
    orderBy: { createdAt: "desc" },
  });

  const heroImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCsmqBdXziYkvSXG3U0tdsBNnYy1bavU2J2uHEZuB5-yvPaMsAw0ZA9QGHzUA299juZS5k2dZJNzcG8BSz9y9EqOVI7Sk4uJ4Si3cbGzbPqzJ9cnwUItQWhU4TRNXc46VsLyEj87OMxk3kSgZOklEXLo19Rm6--PgAdI1U-Z8KCJ7bSlsIEo_4MYHQPaze4XiI7G97IZbQdcM2_1IfjjiRyfbNd9eWaTFl-SeP3xI0CNeRyRINyRbQ_dL-V-OL9Rmgzf4Ks7Y-RXTGN",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB6rT4C0hPpUE9WGdRoGYRj2m2CKnvatPJ2jaVecn-nIzGinVxudXtKoXQ9O0ZkxZ7DYcYbrt6wdmmVulHfcruOdMnDx2sI028vWizkxj09Tyf5g1nQR6FXjXp_6LfFmbMgxOUDnispWZSyPHe1OtIclSfNTvfcTi6nl1aLXvl4oOnbl_C1YJG7QAOpg5L1PTutjJQM_-R3rcmHP-mNnriCmZ6qKZZ6yvvjao34mbo2ewGXL-zagQgvFzm92vQNlAW68WsTDSNozOMy",
  ];

  const statusMeta: Record<string, { label: string; progress: number; chipClass: string; progressClass: string; phase: string }> = {
    IN_PRODUCTION: {
      label: "In Production",
      progress: 65,
      chipClass: "bg-accent-cyan text-white",
      progressClass: "bg-accent-cyan",
      phase: "3D Printing Phase",
    },
    SHIPPED: {
      label: "Ready to Ship",
      progress: 95,
      chipClass: "bg-primary text-white",
      progressClass: "bg-primary",
      phase: "Quality Check Passed",
    },
    DELIVERED: {
      label: "Delivered",
      progress: 100,
      chipClass: "bg-green-500 text-white",
      progressClass: "bg-green-500",
      phase: "Delivered",
    },
  };

  return (
    <div className="bg-background-light font-display text-slate-900">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white px-6 lg:px-20 py-4 sticky top-0 z-50">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3 text-primary">
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined notranslate" translate="no">toys</span>
              </div>
              <h2 className="text-slate-900 text-xl font-black leading-tight tracking-tight">FiggyFun</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8" aria-label="Main">
              <Link className="text-slate-600 text-sm font-semibold hover:text-primary transition-colors" href="/products">Shop</Link>
              <Link className="text-slate-600 text-sm font-semibold hover:text-primary transition-colors" href="/create">How it Works</Link>
              <Link className="text-slate-600 text-sm font-semibold hover:text-primary transition-colors" href="/products">Gallery</Link>
              <Link className="text-slate-600 text-sm font-semibold hover:text-primary transition-colors" href="/">Support</Link>
            </nav>
          </div>
          <div className="flex flex-1 justify-end gap-6 items-center">
            <label className="hidden sm:flex flex-col min-w-40 h-10 max-w-64 relative">
              <div className="flex w-full flex-1 items-stretch rounded-full h-full">
                <div className="text-slate-400 flex items-center justify-center pl-4 pr-2">
                  <span className="material-symbols-outlined text-[20px] notranslate" translate="no">search</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 border-none bg-slate-100 focus:ring-2 focus:ring-primary rounded-full h-full placeholder:text-slate-400 text-sm font-normal" placeholder="Search your collection..." value="" readOnly />
              </div>
            </label>
            <button className="flex items-center justify-center rounded-full size-10 bg-slate-100 text-slate-700 hover:bg-primary/10 transition-all">
              <span className="material-symbols-outlined notranslate" translate="no">shopping_cart</span>
            </button>
            <div className="size-10 rounded-full border-2 border-primary/20 p-0.5 bg-white overflow-hidden">
              <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAlMLTAjtjVusPzP57yY_DQPWB9PREkyrG5ZCrpanfciAZVNRiXT7bEt4mp8zkKlR5zxZkbS4yDGiwm9IkrrHNxuD_-3UNVM7oeeHImUJtnjCbpe_pemAq6l9y_tpmdUD482GF0jpvls7LBWWS19aBf2uadLwx_n_KypMrZS2SlTW-DNxCysuHz9Bs-cOzrHb3rjn1FDgnJMNiArkb5i1pKELVXFxC2Vz-BxNLJ0MJUZ_mZZAhREibe3MhnqnZHgblvXh6iE-Vf8mCg")' }} />
            </div>
          </div>
        </header>

        <main className="flex flex-1 px-6 lg:px-20 py-10 gap-8">
          <aside className="hidden lg:flex flex-col w-64 shrink-0 gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 px-2">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl notranslate" translate="no">face</span>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-slate-900 text-lg font-bold">Hi, {user.name || "Alex"}!</h1>
                  <p className="text-slate-500 text-xs">Figgy Explorer</p>
                </div>
              </div>
              <nav className="flex flex-col gap-2" aria-label="Account menu">
                <Link className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 transition-all" href="/account/orders">
                  <span className="material-symbols-outlined notranslate" translate="no">package_2</span>
                  <span className="text-sm font-bold">My Orders</span>
                </Link>
                <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 transition-all" href="/account/orders">
                  <span className="material-symbols-outlined notranslate" translate="no">person</span>
                  <span className="text-sm font-bold">Profile Settings</span>
                </Link>
              </nav>
            </div>
            <div className="mt-auto p-6 rounded-2xl bg-gradient-to-br from-primary to-indigo-600 text-white flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Creator Tier</p>
              <h3 className="text-xl font-black leading-tight">Create your next buddy!</h3>
              <Link className="bg-white text-primary text-sm font-bold py-2 px-4 rounded-full w-fit hover:scale-105 transition-transform" href="/create">Start Building</Link>
            </div>
          </aside>

          <section className="flex-1 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Order Tracking</h2>
                <p className="text-slate-500">Keep an eye on your personalized 3D pals as they come to life.</p>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              <button className="flex items-center gap-2 h-10 px-5 rounded-full bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm">
                All Orders <span className="bg-slate-100 px-2 py-0.5 rounded-full text-[10px]">{orders.length}</span>
              </button>
              <button className="flex items-center gap-2 h-10 px-5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-sm font-bold">
                <span className="material-symbols-outlined text-[18px] notranslate" translate="no">precision_manufacturing</span> In Production
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {orders.map((order, idx) => {
                const meta = statusMeta[order.status] ?? {
                  label: order.status.replaceAll("_", " "),
                  progress: 40,
                  chipClass: "bg-slate-500 text-white",
                  progressClass: "bg-slate-500",
                  phase: "Order Received",
                };
                const item = order.items[0];
                const image = item?.product.images[0]?.url || heroImages[idx % heroImages.length];
                return (
                  <div key={order.id} className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-transparent hover:border-primary/20 flex flex-col md:flex-row gap-6">
                    <div className="relative w-full md:w-64 aspect-square bg-slate-50 rounded-xl overflow-hidden">
                      <div className="absolute top-3 left-3 z-10">
                        <span className={`${meta.chipClass} text-[10px] font-black uppercase px-2 py-1 rounded-full shadow-sm`}>
                          {meta.label}
                        </span>
                      </div>
                      <div className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform group-hover:scale-110" style={{ backgroundImage: `url("${image}")` }} />
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-2">
                      <div className="flex flex-col gap-1">
                        <p className="text-primary text-xs font-bold uppercase tracking-wider">Order #{order.id.slice(-4)}</p>
                        <h3 className="text-xl font-bold text-slate-900">{item?.product.name || "Custom Figure"}</h3>
                        <p className="text-slate-500 text-sm mt-2">Placed on {new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                        <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className={`${meta.progressClass} h-full`} style={{ width: `${meta.progress}%` }} />
                        </div>
                        <div className="flex justify-between mt-2">
                          <p className={`text-[10px] font-bold ${meta.label === "In Production" ? "text-accent-cyan" : "text-primary"}`}>{meta.phase}</p>
                          <p className="text-slate-400 text-[10px]">Total: ${Number(order.total).toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-6">
                        <Link href={`/account/orders/${order.id}`} className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all">
                          Order Details
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
              {!orders.length ? (
                <div className="bg-white rounded-2xl p-8 border border-primary/10">
                  <p className="font-bold">No orders yet.</p>
                  <Link className="text-primary font-bold mt-2 inline-block" href="/products">Start shopping</Link>
                </div>
              ) : null}
            </div>
          </section>
        </main>

        <button className="lg:hidden fixed bottom-6 right-6 size-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-50">
          <span className="material-symbols-outlined text-3xl notranslate" translate="no">add</span>
        </button>
      </div>
    </div>
  );
}
