import Link from "next/link";

export const metadata = {
    title: "Sipariş Onaylandı | FiggyFun",
    description: "Siparişiniz başarıyla oluşturuldu.",
};

type Props = {
    searchParams: Promise<{ orderId?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: Props) {
    const params = await searchParams;
    const orderId = params.orderId;

    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="size-28 bg-green-50 rounded-full flex items-center justify-center mb-8 animate-bounce">
                <span className="material-symbols-outlined text-6xl text-green-500 notranslate" translate="no">
                    check_circle
                </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                Siparişiniz Alındı! 🎉
            </h1>

            <p className="text-slate-600 text-lg max-w-md mb-4">
                Kişiselleştirilmiş 3D figürünüz oluşturulmaya başlanacak. Siparişinizle ilgili güncellemeleri e-posta ile alacaksınız.
            </p>

            {orderId && (
                <div className="bg-primary/5 border border-primary/20 rounded-xl px-6 py-3 mb-8">
                    <p className="text-sm text-slate-500">Sipariş Numaranız</p>
                    <p className="text-lg font-black text-primary">#{orderId.slice(-8).toUpperCase()}</p>
                </div>
            )}

            <div className="flex flex-col gap-6 max-w-md w-full">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-white rounded-xl p-4 border border-primary/5 shadow-sm">
                        <span className="material-symbols-outlined text-2xl text-primary mb-2 notranslate" translate="no">schedule</span>
                        <p className="text-xs font-bold text-slate-600">Üretim Süresi</p>
                        <p className="text-sm font-black">5-7 Gün</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-primary/5 shadow-sm">
                        <span className="material-symbols-outlined text-2xl text-primary mb-2 notranslate" translate="no">local_shipping</span>
                        <p className="text-xs font-bold text-slate-600">Kargo</p>
                        <p className="text-sm font-black">Ücretsiz</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-primary/5 shadow-sm">
                        <span className="material-symbols-outlined text-2xl text-primary mb-2 notranslate" translate="no">verified</span>
                        <p className="text-xs font-bold text-slate-600">Kalite</p>
                        <p className="text-sm font-black">Garantili</p>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <Link
                        href="/account/orders"
                        className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                    >
                        Siparişlerimi Gör
                    </Link>
                    <Link
                        href="/products"
                        className="bg-white text-primary px-8 py-4 rounded-full font-bold border-2 border-primary/20 hover:border-primary transition-colors"
                    >
                        Alışverişe Devam
                    </Link>
                </div>
            </div>
        </div>
    );
}
