import Link from "next/link";

export function StoreFooter() {
    return (
        <footer className="px-6 lg:px-20 py-12 border-t border-slate-200 bg-white/50">
            <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-12">
                <section className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-xl notranslate" translate="no">toys</span>
                        </div>
                        <h2 className="text-primary text-xl font-black">FiggyFun</h2>
                    </div>
                    <p className="text-slate-500 max-w-xs">3D baskı büyüsüyle çocukluk anılarınızı somutlaştırıyoruz.</p>
                    <div className="flex gap-4">
                        {["share", "favorite", "chat"].map((icon) => (
                            <div key={icon} className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
                                <span className="material-symbols-outlined notranslate" translate="no">{icon}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                    <section className="flex flex-col gap-4">
                        <h4 className="font-bold">Keşfet</h4>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/products">Stiller</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/products">Galeri</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/create">Nasıl Çalışır</Link>
                    </section>
                    <section className="flex flex-col gap-4">
                        <h4 className="font-bold">Destek</h4>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">Yardım Merkezi</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">Kargo</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">İade</Link>
                    </section>
                    <section className="flex flex-col gap-4">
                        <h4 className="font-bold">Yasal</h4>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">Gizlilik</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">Koşullar</Link>
                        <Link className="text-slate-500 hover:text-primary transition-colors" href="/">Güvenlik</Link>
                    </section>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-sm">
                © 2026 FiggyFun. Tüm hakları saklıdır.
            </div>
        </footer>
    );
}
