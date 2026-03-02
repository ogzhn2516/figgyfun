"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
    productId: string;
    basePrice: number;
    className?: string;
};

export function AddToCartButton({ productId, basePrice, className }: Props) {
    const router = useRouter();
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    async function handleAddToCart() {
        setStatus("loading");
        try {
            const res = await fetch("/api/cart/items", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    productId,
                    quantity: 1,
                    selectedOptions: [],
                    unitPrice: basePrice,
                }),
            });

            if (res.ok) {
                setStatus("success");
                setTimeout(() => {
                    setStatus("idle");
                    router.refresh();
                }, 1500);
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 2000);
            }
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 2000);
        }
    }

    return (
        <button
            onClick={handleAddToCart}
            disabled={status === "loading"}
            className={`w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-full shadow-xl shadow-primary/25 transition-all flex items-center justify-center gap-3 ${status === "loading" ? "opacity-70 cursor-wait" : ""} ${status === "success" ? "!bg-green-500" : ""} ${status === "error" ? "!bg-red-500" : ""} ${className || ""}`}
        >
            {status === "idle" && (
                <>
                    <span className="material-symbols-outlined notranslate" translate="no">magic_button</span>
                    FİGÜRÜMÜ OLUŞTUR
                </>
            )}
            {status === "loading" && (
                <>
                    <span className="material-symbols-outlined animate-spin notranslate" translate="no">progress_activity</span>
                    Ekleniyor...
                </>
            )}
            {status === "success" && (
                <>
                    <span className="material-symbols-outlined notranslate" translate="no">check_circle</span>
                    Sepete Eklendi!
                </>
            )}
            {status === "error" && (
                <>
                    <span className="material-symbols-outlined notranslate" translate="no">error</span>
                    Hata oluştu
                </>
            )}
        </button>
    );
}
