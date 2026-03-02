"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useState } from "react";

export function StoreHeader() {
    const { data: session } = useSession();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-md border-b border-primary/10">
            <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 lg:px-20 py-4">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                            <span className="material-symbols-outlined notranslate" translate="no">toys</span>
                        </div>
                        <h2 className="text-primary text-2xl font-black leading-tight tracking-tight">FiggyFun</h2>
                    </Link>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10" aria-label="Main">
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/">Ana Sayfa</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/products">Tüm Ürünler</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/abonelik">Abonelik</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/ozel-tasarim">Özel Tasarım</Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    {/* Search - desktop only */}
                    <label className="hidden lg:flex flex-col min-w-40 h-10 max-w-64">
                        <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-primary/10 border border-primary/5">
                            <div className="text-primary flex items-center justify-center pl-4">
                                <span className="material-symbols-outlined text-[20px] notranslate" translate="no">search</span>
                            </div>
                            <input
                                className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 h-full placeholder:text-primary/50 px-4 pl-2 text-sm font-medium"
                                placeholder="FigÃ¼r ara..."
                            />
                        </div>
                    </label>

                    {/* Cart */}
                    <Link
                        href="/cart"
                        className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all relative"
                        aria-label="Sepet"
                    >
                        <span className="material-symbols-outlined text-[20px] notranslate" translate="no">shopping_cart</span>
                    </Link>

                    {/* Auth */}
                    {session?.user ? (
                        <Link
                            href="/account/orders"
                            className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
                            aria-label="HesabÄ±m"
                        >
                            <span className="material-symbols-outlined text-[20px] notranslate" translate="no">person</span>
                        </Link>
                    ) : (
                        <Link
                            href="/account/login"
                            className="hidden sm:flex min-w-[100px] items-center justify-center rounded-full h-10 px-5 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
                        >
                            GiriÅŸ Yap
                        </Link>
                    )}

                    {/* Mobile hamburger */}
                    <button
                        className="flex md:hidden size-10 items-center justify-center rounded-full bg-primary/10 text-primary"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="MenÃ¼"
                    >
                        <span className="material-symbols-outlined notranslate" translate="no">
                            {mobileOpen ? "close" : "menu"}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <nav className="md:hidden bg-white border-t border-primary/10 px-6 py-4 flex flex-col gap-3 animate-in slide-in-from-top">
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors py-2" href="/" onClick={() => setMobileOpen(false)}>Ana Sayfa</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors py-2" href="/products" onClick={() => setMobileOpen(false)}>Tüm Ürünler</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors py-2" href="/abonelik" onClick={() => setMobileOpen(false)}>Abonelik</Link>
                    <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors py-2" href="/ozel-tasarim" onClick={() => setMobileOpen(false)}>Özel Tasarım</Link>
                    {!session?.user && (
                        <Link className="text-primary text-sm font-bold py-2" href="/account/login" onClick={() => setMobileOpen(false)}>Giriş Yap</Link>
                    )}
                </nav>
            )}
        </header>
    );
}

