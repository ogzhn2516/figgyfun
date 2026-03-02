import Link from "next/link";

export function ExploreFooter() {
  return (
    <footer className="mt-24 border-t border-primary/10 py-12 px-6 md:px-10 bg-white">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-2xl notranslate" translate="no">toys</span>
            </div>
            <h2 className="text-primary text-2xl font-black">FiggyFun</h2>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">Making 3D toys fun and personalized for everyone. Join the collector revolution!</p>
        </section>

        <section>
          <h4 className="font-bold text-lg mb-6">Explore</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><Link className="hover:text-primary transition-colors" href="/products">Featured Artists</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/products">New Drops</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/products">Limited Editions</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/create">Style Guide</Link></li>
          </ul>
        </section>

        <section>
          <h4 className="font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><Link className="hover:text-primary transition-colors" href="/">Help Center</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/">Shipping Info</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/">Return Policy</Link></li>
            <li><Link className="hover:text-primary transition-colors" href="/">Contact Us</Link></li>
          </ul>
        </section>

        <section>
          <h4 className="font-bold text-lg mb-6">Stay Fun!</h4>
          <p className="text-sm text-slate-500 mb-4">Join our newsletter for fresh drops.</p>
          <form className="flex gap-2">
            <input className="bg-background-light border-none rounded-xl text-sm flex-1 px-4 py-3 focus:ring-2 focus:ring-primary" placeholder="Email" type="email" />
            <button className="bg-accent-turquoise text-white px-4 py-3 rounded-xl shadow-lg shadow-accent-turquoise/20 hover:bg-accent-turquoise/90 transition-all" aria-label="Send">
              <span className="material-symbols-outlined notranslate" translate="no">send</span>
            </button>
          </form>
        </section>
      </div>

      <div className="max-w-[1440px] mx-auto mt-10 pt-6 border-t border-primary/5 text-center text-slate-400 text-sm font-medium">
        (c) 2024 FiggyFun 3D Collectibles. All rights reserved.
      </div>
    </footer>
  );
}


