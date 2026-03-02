import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background-light flex flex-col items-center justify-center p-8 text-center">
            <div className="size-32 bg-primary/10 rounded-full flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-7xl text-primary notranslate" translate="no">
                    search_off
                </span>
            </div>
            <h1 className="text-6xl font-black text-slate-900 mb-4">404</h1>
            <h2 className="text-2xl font-bold text-slate-700 mb-4">Sayfa Bulunamadı</h2>
            <p className="text-slate-500 max-w-md mb-8">
                Aradığınız sayfa mevcut değil veya taşınmış olabilir. Ana sayfaya dönüp tekrar deneyebilirsiniz.
            </p>
            <div className="flex gap-4">
                <Link
                    href="/"
                    className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                >
                    Ana Sayfaya Dön
                </Link>
                <Link
                    href="/products"
                    className="bg-white text-primary px-8 py-4 rounded-full font-bold border-2 border-primary/20 hover:border-primary transition-colors"
                >
                    Mağazaya Git
                </Link>
            </div>
        </div>
    );
}
