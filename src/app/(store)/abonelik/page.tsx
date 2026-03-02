import Link from "next/link";
import { getSubscriptionSettings } from "@/lib/subscription-settings";

export const metadata = {
  title: "Abonelik | FiggyFun",
  description: "FiggyFun VIP Club ile her ay hediye, ücretsiz kargo ve öncelikli üretim avantajları.",
};

export const dynamic = "force-dynamic";

const toneClassMap = {
  cyan: "bg-cyan-500/15 text-cyan-300",
  pink: "bg-pink-500/15 text-pink-300",
  amber: "bg-amber-500/15 text-amber-300",
  emerald: "bg-emerald-500/15 text-emerald-300",
} as const;

export default async function SubscriptionPage() {
  const settings = await getSubscriptionSettings();

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(122,93,254,0.18),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(255,216,77,0.2),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(56,224,196,0.16),transparent_45%)]" />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-20 py-12 lg:py-16 space-y-16">
        <section className="rounded-[2rem] border border-primary/20 bg-background-dark text-white p-8 lg:p-14 shadow-2xl shadow-primary/10">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-primary">
              <span className="material-symbols-outlined text-base notranslate" translate="no">workspace_premium</span>
              {settings.heroBadge}
            </div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tight leading-[1.05]">{settings.heroTitle}</h1>
            <p className="text-slate-300 text-base lg:text-lg max-w-2xl mx-auto">{settings.heroDescription}</p>
            <div className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 p-1.5 text-sm font-bold">
              <span className="rounded-xl bg-primary px-4 py-2 text-background-dark">{settings.billingMonthlyLabel}</span>
              <span className="px-4 py-2 text-slate-300">{settings.billingYearlyLabel} ({settings.billingYearlyDiscountLabel})</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {settings.plans.map((plan) => (
            <article
              key={plan.id}
              className={
                plan.featured
                  ? "relative rounded-[2rem] border-2 border-primary bg-background-dark text-white p-8 shadow-2xl shadow-primary/20"
                  : "relative rounded-[2rem] border border-primary/15 bg-white p-8 shadow-xl"
              }
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-widest text-background-dark">
                  En Çok Tercih Edilen
                </span>
              )}

              <div className="space-y-4">
                <h2 className={plan.featured ? "text-2xl font-black text-primary" : "text-2xl font-black text-slate-900"}>{plan.name}</h2>
                <p className={plan.featured ? "text-slate-300" : "text-slate-600"}>{plan.subtitle}</p>

                <div className="grid grid-cols-2 gap-3">
                  <div className={plan.featured ? "rounded-xl bg-white/5 border border-white/10 p-4" : "rounded-xl bg-primary/5 border border-primary/15 p-4"}>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{settings.billingMonthlyLabel}</p>
                    <p className={plan.featured ? "text-2xl font-black text-white" : "text-2xl font-black text-slate-900"}>{plan.monthlyPrice}</p>
                  </div>
                  <div className={plan.featured ? "rounded-xl bg-white/5 border border-white/10 p-4" : "rounded-xl bg-primary/5 border border-primary/15 p-4"}>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{settings.billingYearlyLabel}</p>
                    <p className={plan.featured ? "text-2xl font-black text-white" : "text-2xl font-black text-slate-900"}>{plan.yearlyPrice}</p>
                  </div>
                </div>

                <Link
                  href="/create"
                  className={
                    plan.featured
                      ? "inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary text-background-dark text-sm font-black shadow-lg shadow-primary/30"
                      : "inline-flex h-12 w-full items-center justify-center rounded-xl bg-slate-900 text-white text-sm font-black"
                  }
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3 pt-2">
                  {plan.perks.map((perk) => (
                    <li key={perk} className={plan.featured ? "flex items-start gap-2 text-sm text-slate-200" : "flex items-start gap-2 text-sm text-slate-700"}>
                      <span className="material-symbols-outlined text-primary text-lg notranslate" translate="no">check_circle</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-3xl font-black tracking-tight text-slate-900">{settings.perksTitle}</h3>
            <p className="text-slate-600">{settings.perksSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {settings.perkCards.map((perk) => (
              <article key={perk.id} className="rounded-2xl border border-primary/15 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className={`size-12 rounded-xl ${toneClassMap[perk.tone]} flex items-center justify-center`}>
                  <span className="material-symbols-outlined notranslate" translate="no">{perk.icon}</span>
                </div>
                <h4 className="mt-4 text-base font-black text-slate-900">{perk.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{perk.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-primary/20 bg-gradient-to-r from-primary/10 via-secondary/15 to-accent-turquoise/15 p-8 lg:p-10 text-center space-y-4">
          <h3 className="text-3xl font-black tracking-tight text-slate-900">{settings.ctaTitle}</h3>
          <p className="text-slate-700 max-w-2xl mx-auto">{settings.ctaDescription}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {settings.paymentBadges.map((badge) => (
              <span key={badge} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 border border-slate-200">
                {badge}
              </span>
            ))}
          </div>
          <Link
            href="/create"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-7 text-sm font-black text-white shadow-lg shadow-primary/25"
          >
            {settings.ctaButtonText}
          </Link>
        </section>

        <section className="space-y-4">
          <h3 className="text-2xl font-black tracking-tight text-slate-900">{settings.faqTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {settings.faqs.map((faq) => (
              <article key={faq.id} className="rounded-2xl border border-primary/15 bg-white p-5">
                <h4 className="font-bold text-slate-900">{faq.question}</h4>
                <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
