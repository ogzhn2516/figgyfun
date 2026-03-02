import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getSubscriptionSettings } from "@/lib/subscription-settings";
import { AdminSubscriptionManager } from "@/components/AdminSubscriptionManager";

export const dynamic = "force-dynamic";

export default async function AdminSubscriptionPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/account/login");
  }

  const settings = await getSubscriptionSettings();

  return (
    <div className="min-h-screen bg-background-light p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Abonelik Yönetimi</h1>
            <p className="text-slate-500 mt-1">Abonelik sayfasındaki tüm metinler, indirim oranları ve plan içeriklerini buradan yönet.</p>
          </div>
          <Link href="/admin" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold hover:bg-slate-50">
            Dashboarda Dön
          </Link>
        </div>

        <AdminSubscriptionManager initialSettings={settings} />
      </div>
    </div>
  );
}
