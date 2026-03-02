import Link from "next/link";

export function ExploreHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10 px-6 md:px-10 py-3">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl notranslate" translate="no">toys</span>
            </div>
            <h2 className="text-primary text-xl font-black leading-tight tracking-tight">FiggyFun</h2>
          </div>
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            <Link className="text-slate-600 hover:text-primary transition-colors text-sm font-semibold" href="/">Ana Sayfa</Link>
            <Link className="text-primary text-sm font-semibold border-b-2 border-primary" href="/products">Tüm Ürünler</Link>
            <Link className="text-slate-600 hover:text-primary transition-colors text-sm font-semibold" href="/abonelik">Abonelik</Link>
            <Link className="text-slate-600 hover:text-primary transition-colors text-sm font-semibold" href="/ozel-tasarim">Özel Tasarım</Link>
          </nav>
        </div>

        <div className="flex flex-1 justify-end items-center gap-4">
          <label className="hidden md:flex relative w-full max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
              <span className="material-symbols-outlined notranslate" translate="no">search</span>
            </span>
            <input
              className="w-full bg-primary/5 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 placeholder:text-primary/50 text-sm"
              placeholder="Search figurines..."
              type="text"
              aria-label="Search figurines"
            />
          </label>
          <button className="p-2 rounded-full bg-accent-turquoise/10 text-accent-turquoise hover:bg-accent-turquoise/20 transition-all" aria-label="Open cart">
            <span className="material-symbols-outlined notranslate" translate="no">shopping_cart</span>
          </button>
          <button className="p-2 rounded-full bg-accent-pink/10 text-accent-pink hover:bg-accent-pink/20 transition-all" aria-label="Favorites">
            <span className="material-symbols-outlined notranslate" translate="no">favorite</span>
          </button>
          <div className="size-10 rounded-full border-2 border-primary p-0.5 overflow-hidden">
            <img
              alt="User Profile Avatar"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdW3m-qBUDDD-6DrOyx8EN2_s-ZFEbd368P_bbR-y9XXhkBHh8yzlGqEs8piFGxso9jdCnmu1xWJrHHZf7fewbAz6FVp-zP8PsMh3Hw_lIfC9kfEa7yKCC84gQf3jN4vA6t04WVTTMG8b05B34T5fp6oFJLw3XGmM-yJM0udopg0bourftRScdVw6orIpiU4rmOVifdtSv4s39uX-eSRByVD4Jhmh_bkwTGtVcB8eOQdzizn_SVFUzWgKA8IKgxEp4qAVboIP_znc1"
            />
          </div>
        </div>
      </div>
    </header>
  );
}



