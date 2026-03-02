"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type CartItemData = {
    id: string;
    quantity: number;
    unitPrice: string;
    product: {
        name: string;
        slug: string;
        images: { url: string }[];
    };
};

type Props = {
    initialItems: CartItemData[];
    initialSubtotal: number;
};

export function CartPageClient({ initialItems, initialSubtotal }: Props) {
    const router = useRouter();
    const [items, setItems] = useState(initialItems);
    const [loading, setLoading] = useState<string | null>(null);

    const subtotal = items.reduce(
        (sum, item) => sum + Number(item.unitPrice) * item.quantity,
        0
    );

    async function updateQty(id: string, newQty: number) {
        if (newQty < 1) return removeItem(id);
        setLoading(id);
        try {
            const res = await fetch(`/api/cart/items/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity: newQty }),
            });
            if (res.ok) {
                setItems((prev) =>
                    prev.map((item) =>
                        item.id === id ? { ...item, quantity: newQty } : item
                    )
                );
            }
        } finally {
            setLoading(null);
        }
    }

    async function removeItem(id: string) {
        setLoading(id);
        try {
            const res = await fetch(`/api/cart/items/${id}`, { method: "DELETE" });
            if (res.ok) {
                setItems((prev) => prev.filter((item) => item.id !== id));
            }
        } finally {
            setLoading(null);
        }
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl text-primary notranslate" translate="no">
                        shopping_cart
                    </span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Sepetiniz Boş</h2>
                <p className="text-slate-500 mb-8 max-w-md">
                    Henüz sepetinize ürün eklemediniz. Harika figürlerimizi keşfetmek için mağazamıza göz atın!
                </p>
                <a
                    href="/products"
                    className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                >
                    <span className="material-symbols-outlined notranslate" translate="no">storefront</span>
                    Mağazaya Git
                </a>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-6">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={`flex flex-col sm:flex-row gap-6 p-6 rounded-xl bg-white border border-primary/10 shadow-sm hover:shadow-md transition-shadow ${loading === item.id ? "opacity-60 pointer-events-none" : ""}`}
                    >
                        <div className="w-full sm:w-32 h-32 rounded-xl bg-primary/5 overflow-hidden flex-shrink-0">
                            <div
                                className="w-full h-full bg-cover bg-center"
                                style={{
                                    backgroundImage: `url('${item.product.images[0]?.url || ""}')`,
                                }}
                            />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-black text-slate-900">
                                        {item.product.name}
                                    </h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Özel figür konfigürasyonu
                                    </p>
                                    <a
                                        className="text-primary text-sm font-bold mt-2 inline-flex items-center gap-1 hover:underline"
                                        href={`/products/${item.product.slug}`}
                                    >
                                        <span className="material-symbols-outlined text-sm notranslate" translate="no">edit</span>
                                        Tasarımı düzenle
                                    </a>
                                </div>
                                <p className="text-lg font-black text-primary">
                                    ₺{(Number(item.unitPrice) * item.quantity).toFixed(2)}
                                </p>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <div className="flex items-center bg-background-light rounded-full p-1 border border-primary/5">
                                    <button
                                        onClick={() => updateQty(item.id, item.quantity - 1)}
                                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-primary shadow-sm hover:bg-primary hover:text-white transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-sm notranslate" translate="no">remove</span>
                                    </button>
                                    <span className="px-4 text-sm font-black text-slate-900">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQty(item.id, item.quantity + 1)}
                                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-primary shadow-sm hover:bg-primary hover:text-white transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-sm notranslate" translate="no">add</span>
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-slate-400 hover:text-red-500 transition-colors"
                                >
                                    <span className="material-symbols-outlined notranslate" translate="no">delete</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="pt-8 border-t border-dashed border-primary/20">
                    <a className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all" href="/products">
                        <span className="material-symbols-outlined notranslate" translate="no">arrow_back</span>
                        Daha Fazla Figür Oluştur
                    </a>
                </div>
            </div>

            <div className="lg:sticky lg:top-28">
                <div className="bg-accent-yellow rounded-xl p-8 shadow-xl text-slate-900">
                    <h2 className="text-2xl font-black mb-6 border-b border-black/10 pb-4">Sipariş Özeti</h2>
                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between font-medium">
                            <span>Ara Toplam ({items.length} ürün)</span>
                            <span>₺{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-medium">
                            <span>Kargo</span>
                            <span className="italic">Sonra hesaplanır</span>
                        </div>
                        <div className="flex justify-between text-xl font-black pt-4 border-t border-black/10">
                            <span>Toplam</span>
                            <span>₺{subtotal.toFixed(2)}</span>
                        </div>
                    </div>
                    <a
                        className="w-full bg-primary text-white py-4 px-6 rounded-full font-black text-lg shadow-lg hover:scale-105 transition-transform active:scale-95 flex items-center justify-center gap-2"
                        href="/checkout"
                    >
                        Ödemeye Geç
                        <span className="material-symbols-outlined notranslate" translate="no">shopping_cart_checkout</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
