"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
    subtotal: number;
    itemCount: number;
    firstItemName: string;
    firstItemImage: string;
};

export function CheckoutPageClient({ subtotal, itemCount, firstItemName, firstItemImage }: Props) {
    const router = useRouter();
    const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus("loading");
        setErrorMsg("");

        const fd = new FormData(event.currentTarget);

        const payload = {
            email: String(fd.get("email") || ""),
            phone: String(fd.get("phone") || ""),
            shipping: 0,
            address: {
                line1: String(fd.get("line1") || ""),
                line2: String(fd.get("line2") || ""),
                city: String(fd.get("city") || ""),
                state: String(fd.get("state") || ""),
                zip: String(fd.get("zip") || ""),
                country: String(fd.get("country") || "TR"),
            },
        };

        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setErrorMsg(data.error?.message || "Sipariş oluşturulamadı. Lütfen bilgilerinizi kontrol edin.");
                setStatus("error");
                return;
            }

            const data = await res.json();
            router.push(`/checkout/success?orderId=${data.order.id}`);
        } catch {
            setErrorMsg("Bir bağlantı hatası oluştu. Lütfen tekrar deneyin.");
            setStatus("error");
        }
    }

    return (
        <form onSubmit={onSubmit} className="w-full max-w-[800px] flex flex-col gap-8">
            <div className="flex flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
                    <span className="material-symbols-outlined text-sm notranslate" translate="no">lock</span>
                    Güvenli Şifreleme Aktif
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight">Güvenli Ödeme</h1>
                <p className="text-slate-600 text-lg">Kişiselleştirilmiş 3D koleksiyonunuz için siparişinizi tamamlayın</p>
            </div>

            {errorMsg && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm font-medium flex items-center gap-2">
                    <span className="material-symbols-outlined notranslate" translate="no">error</span>
                    {errorMsg}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 flex flex-col gap-10">
                    {/* Contact */}
                    <section className="flex flex-col gap-6 p-8 bg-white rounded-xl shadow-sm border border-primary/5">
                        <div className="flex items-center gap-4">
                            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white font-bold">1</span>
                            <h2 className="text-2xl font-bold">İletişim Bilgileri</h2>
                        </div>
                        <div className="flex flex-col gap-4">
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">E-posta Adresi</span>
                                <input name="email" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="email@adresiniz.com" type="email" required />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Telefon Numarası</span>
                                <input name="phone" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="0555 123 4567" type="tel" required />
                            </label>
                        </div>
                    </section>

                    {/* Address */}
                    <section className="flex flex-col gap-6 p-8 bg-white rounded-xl shadow-sm border border-primary/5">
                        <div className="flex items-center gap-4">
                            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white font-bold">2</span>
                            <h2 className="text-2xl font-bold">Teslimat Adresi</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="flex flex-col gap-2 md:col-span-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Adres</span>
                                <input name="line1" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="Sokak, Mahalle, No" type="text" required />
                            </label>
                            <label className="flex flex-col gap-2 md:col-span-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Adres Satırı 2 (Opsiyonel)</span>
                                <input name="line2" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="Apt, Daire, Kat" type="text" />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Şehir</span>
                                <input name="city" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="İstanbul" type="text" required />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">İlçe</span>
                                <input name="state" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="Kadıköy" type="text" required />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Posta Kodu</span>
                                <input name="zip" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" placeholder="34000" type="text" required />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700 ml-1">Ülke</span>
                                <input name="country" className="w-full h-14 rounded-xl border border-primary/20 bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary px-5" defaultValue="TR" type="text" required />
                            </label>
                        </div>
                    </section>

                    {/* Payment placeholder */}
                    <section className="flex flex-col gap-6 p-8 bg-white rounded-xl shadow-sm border border-primary/5">
                        <div className="flex items-center gap-4">
                            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white font-bold">3</span>
                            <h2 className="text-2xl font-bold">Ödeme Yöntemi</h2>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2 p-4 border-2 border-primary bg-primary/5 rounded-xl">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary notranslate" translate="no">credit_card</span>
                                        <span className="font-bold">Kredi Kartı</span>
                                    </div>
                                    <span className="text-xs text-slate-400 font-medium">Kapıda ödeme</span>
                                </div>
                                <p className="text-sm text-slate-500">Siparişiniz kapıda ödeme olarak alınacaktır. Online ödeme entegrasyonu yakında eklenecektir.</p>
                            </div>
                        </div>
                    </section>

                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className={`w-full py-5 rounded-full bg-primary text-white font-black text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all ${status === "loading" ? "opacity-70 cursor-wait" : ""}`}
                    >
                        {status === "loading" ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined animate-spin notranslate" translate="no">progress_activity</span>
                                İşleniyor...
                            </span>
                        ) : (
                            `Siparişi Tamamla • ₺${subtotal.toFixed(2)}`
                        )}
                    </button>
                </div>

                {/* Summary sidebar */}
                <aside className="flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-xl border border-primary/5 shadow-sm sticky top-24">
                        <h3 className="text-xl font-bold mb-6">Sipariş Özeti</h3>
                        <div className="flex gap-4 mb-6">
                            <div className="size-20 bg-primary/10 rounded-xl flex items-center justify-center overflow-hidden">
                                {firstItemImage && <img className="object-cover w-full h-full" src={firstItemImage} alt={firstItemName} />}
                            </div>
                            <div className="flex flex-col justify-center">
                                <p className="font-bold line-clamp-1">{firstItemName || "Kişiselleştirilmiş Figür"}</p>
                                <p className="text-sm text-slate-500">{itemCount} ürün</p>
                                <p className="font-bold text-primary mt-1">₺{subtotal.toFixed(2)}</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 border-t border-primary/10 pt-4">
                            <div className="flex justify-between text-slate-600"><span>Ara Toplam</span><span>₺{subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between text-slate-600"><span>Kargo</span><span className="text-green-500 font-medium">ÜCRETSİZ</span></div>
                            <div className="flex justify-between text-xl font-black pt-2"><span>Toplam</span><span>₺{subtotal.toFixed(2)}</span></div>
                        </div>
                    </div>
                </aside>
            </div>
        </form>
    );
}
