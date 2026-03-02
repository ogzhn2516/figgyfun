"use client";

import Link from "next/link";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-screen bg-background-light flex flex-col items-center justify-center p-8 text-center">
            <div className="size-32 bg-red-50 rounded-full flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-7xl text-red-500 notranslate" translate="no">
                    error
                </span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-4">Bir Hata Oluştu</h1>
            <p className="text-slate-500 max-w-md mb-8">
                Beklenmeyen bir hata meydana geldi. Lütfen tekrar deneyin veya ana sayfaya dönün.
            </p>
            <div className="flex gap-4">
                <button
                    onClick={reset}
                    className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                >
                    Tekrar Dene
                </button>
                <Link
                    href="/"
                    className="bg-white text-primary px-8 py-4 rounded-full font-bold border-2 border-primary/20 hover:border-primary transition-colors"
                >
                    Ana Sayfaya Dön
                </Link>
            </div>
        </div>
    );
}
