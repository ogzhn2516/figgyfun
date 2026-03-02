import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";

const subscriptionPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  monthlyPrice: z.string().min(1),
  yearlyPrice: z.string().min(1),
  subtitle: z.string().min(1),
  cta: z.string().min(1),
  featured: z.boolean(),
  perks: z.array(z.string().min(1)).min(1),
});

const subscriptionPerkCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
  tone: z.enum(["cyan", "pink", "amber", "emerald"]),
});

const subscriptionFaqSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const subscriptionSettingsSchema = z.object({
  heroBadge: z.string().min(1),
  heroTitle: z.string().min(1),
  heroDescription: z.string().min(1),
  billingMonthlyLabel: z.string().min(1),
  billingYearlyLabel: z.string().min(1),
  billingYearlyDiscountLabel: z.string().min(1),
  plans: z.array(subscriptionPlanSchema).min(1),
  perksTitle: z.string().min(1),
  perksSubtitle: z.string().min(1),
  perkCards: z.array(subscriptionPerkCardSchema).min(1),
  ctaTitle: z.string().min(1),
  ctaDescription: z.string().min(1),
  paymentBadges: z.array(z.string().min(1)).min(1),
  ctaButtonText: z.string().min(1),
  faqTitle: z.string().min(1),
  faqs: z.array(subscriptionFaqSchema).min(1),
});

export type SubscriptionSettings = z.infer<typeof subscriptionSettingsSchema>;

const DATA_FILE = path.join(process.cwd(), "src", "data", "subscription-settings.json");

export const defaultSubscriptionSettings: SubscriptionSettings = {
  heroBadge: "FiggyFun VIP Club",
  heroTitle: "Her Ay Hediye, Ücretsiz Kargo ve VIP Ayrıcalıklar",
  heroDescription:
    "FiggyFun aboneliğiyle her ay kapına sürpriz figür gelsin, siparişlerin öncelikli üretilsin ve tüm teslimatlarda ücretsiz kargo avantajı senin olsun.",
  billingMonthlyLabel: "Aylık",
  billingYearlyLabel: "Yıllık",
  billingYearlyDiscountLabel: "%20 avantaj",
  plans: [
    {
      id: "star",
      name: "Star",
      monthlyPrice: "₺299",
      yearlyPrice: "₺2.870",
      subtitle: "Koleksiyona yeni başlayanlar için ideal paket.",
      cta: "Star'a Katıl",
      featured: false,
      perks: [
        "Her siparişte ücretsiz standart kargo",
        "%15 figür indirimi",
        "Aylık dijital rozet",
        "Abonelere özel kampanya erişimi",
      ],
    },
    {
      id: "legendary-vip",
      name: "Legendary VIP",
      monthlyPrice: "₺599",
      yearlyPrice: "₺5.750",
      subtitle: "Her ay hediye ve öncelikli üretim isteyenler için en güçlü plan.",
      cta: "En Avantajlı Plan",
      featured: true,
      perks: [
        "Star planındaki her şey",
        "Her ay sürpriz mini hediye figür",
        "Öncelikli 3D tasarım ve üretim sırası",
        "Doğum gününe özel sürpriz paket",
        "VIP müşteri destek hattı",
      ],
    },
  ],
  perksTitle: "VIP Ayrıcalıkları",
  perksSubtitle: "Abone olduğunda her ay otomatik açılan avantajlar",
  perkCards: [
    {
      id: "free-shipping",
      title: "Ücretsiz Kargo",
      description: "Her ay tüm siparişlerinde kargo ücreti ödemezsin.",
      icon: "local_shipping",
      tone: "cyan",
    },
    {
      id: "monthly-gift",
      title: "Aylık Hediye",
      description: "VIP üyeler için her ay özel mini figür gönderimi.",
      icon: "featured_seasonal_and_gifts",
      tone: "pink",
    },
    {
      id: "priority",
      title: "Öncelikli Üretim",
      description: "Siparişin normal sıradan daha hızlı işleme alınır.",
      icon: "bolt",
      tone: "amber",
    },
    {
      id: "discount",
      title: "Özel İndirim",
      description: "Tüm figürlerde üyeye özel sabit indirim oranları.",
      icon: "sell",
      tone: "emerald",
    },
  ],
  ctaTitle: "Macera Başlasın",
  ctaDescription:
    "Gizli ücret yok. İstediğin zaman iptal edebilirsin. Ama üyelerimizin çoğu, her ay gelen sürpriz hediyeleri görünce kalmayı seçiyor.",
  paymentBadges: ["VISA", "Mastercard", "Apple Pay", "Google Pay"],
  ctaButtonText: "Şimdi Abone Ol",
  faqTitle: "Sık Sorulan Sorular",
  faqs: [
    {
      id: "cancel",
      question: "Aboneliği istediğim zaman iptal edebilir miyim?",
      answer: "Evet. Aboneliğini hesap panelinden dilediğin zaman iptal edebilirsin.",
    },
    {
      id: "gift-delivery",
      question: "Aylık hediye figür nasıl gönderiliyor?",
      answer: "Aktif üyelikte her ay otomatik oluşturulur ve adresine ücretsiz kargo ile yollanır.",
    },
    {
      id: "yearly-benefit",
      question: "Yıllık pakette avantaj nedir?",
      answer: "Yıllık ödeme seçeneğinde toplamda yaklaşık %20 daha avantajlı fiyat elde edersin.",
    },
  ],
};

export async function getSubscriptionSettings(): Promise<SubscriptionSettings> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = subscriptionSettingsSchema.safeParse(JSON.parse(raw));
    if (parsed.success) {
      return parsed.data;
    }
  } catch {
    // File missing or malformed; fall back to defaults.
  }

  return defaultSubscriptionSettings;
}

export async function saveSubscriptionSettings(settings: unknown): Promise<SubscriptionSettings> {
  const parsed = subscriptionSettingsSchema.safeParse(settings);
  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(parsed.data, null, 2), "utf-8");

  return parsed.data;
}

export async function resetSubscriptionSettings(): Promise<SubscriptionSettings> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(defaultSubscriptionSettings, null, 2), "utf-8");
  return defaultSubscriptionSettings;
}
