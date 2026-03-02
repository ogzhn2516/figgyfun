import Link from "next/link";

const categories = [
  { title: "Funko Style", icon: "face_retouching_natural", className: "bg-[#7a5dfe] text-white" },
  { title: "Chibi Style", icon: "child_care", className: "bg-[#FFD84D] text-slate-900" },
  { title: "Realistic", icon: "person_pin", className: "bg-[#40E0D0] text-slate-900" },
  { title: "Vinyl", icon: "smart_toy", className: "bg-[#FF69B4] text-white" },
];

const featured = [
  {
    name: "Hero Series",
    price: "$29.99",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7S9GCxzvPNZdfXahL6A7ygOsnytXEW4rVqmvRZ-uNdjg8OK62A1XDJjh95pO3p4xg2frHJ6zE3EwDSt5-K70kKdrfiq5xMiplvSPDhTS6-1Sgfc8yUf--2SYH_IUcFaasHNV23wOq2ZFr86AFrpLUlFKQh48-pCWg51WtwF5rgh9Hhx9KUMPY0WyoqDLqy-XlkebzQxMugZwSWSXWXU7sotqls66Cb6Rv9nLJ0Btp8IsU1CuO76iiAHFgKONvQ1oBanvFQDhtBK-W",
  },
  {
    name: "Galaxy Crew",
    price: "$34.99",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC03K2kA7dyvnkiFVw-wDSEAW0pUcTxMw-aS4Q-QAbCD_jFDUvlNIKYSgNaU62hHkmK_AcS0xkQjqC55XRuiVG2bvSVut7X422vQYJwGx8Jm58WHgsKVQVrKNsqbXdt4KSBEKn2HiTZA9QiICVIItVgrFKhL9lEKvtla8Pl-U4FKldeAC0wIqb_6DKGopWDICktZfvsfblq3CBiSbe6_Pg3ocP_ZIbl79DUaD6Bd6evRNvSxiUgBpCMiPuLkeG-Lvgue4S-yuKx6E8z",
  },
  {
    name: "Magic Kingdom",
    price: "$29.99",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnhlUtxd5D3ir1xz-u6mqHO0g_XBcywBm0L-7SENqgxvEb5y6OVS0HXCUFJ-mtqoskojmbmI2aimMDm67PLpfACmNAIb5oaorF-zIf77QjcS-4PDYHbdb2z-ZIir-lfmPxcPwlKdrps3y5ahFalj3pDCS76H9WyIYpWg-BeP3sqx8R2sxuTpGxxqY05qq0zCYKK-hql9xZnDdIZIZlOVCZrWVyQEa9ISLzFhEnsB0AXFfgI3KwvzoYK_nT1dYWKMgetIM5zsRUuB64",
  },
  {
    name: "Tech Bots",
    price: "$32.99",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCrHu9JNGR8MTWZSOU0tJAO_tGqqRBvd5grZ4AjEdiipns8TKw2V8WLvQfZmdhzhoc7YnjN7gmxmex3XX9X-zZ6pbDIyNLasLbo6d-pv9boAgDOm-yPV9QXljtkCJvK46NEzohJX2ztPZtKOyloHccBxLXZb-9pG7LtRdJlUDqVAXgO1F6FeorI2Ir6GEnMAbx9jRgSY1pao_ZElyHBWsU9E-ctlPBDnGTIqIqcn2BJ9WcYoEY9Xlrn-TPh7pazzynW6SpGHzE82yvD",
  },
];

export function HomeLanding() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light text-slate-900">
      <header className="flex items-center justify-between px-6 lg:px-20 py-6 sticky top-0 bg-background-light/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined notranslate" translate="no">toys</span>
            </div>
            <h2 className="text-primary text-2xl font-black leading-tight tracking-tight">FiggyFun</h2>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-10" aria-label="Main">
          <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/">Ana Sayfa</Link>
          <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/products">Tüm Ürünler</Link>
          <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/abonelik">Abonelik</Link>
          <Link className="text-slate-700 text-sm font-bold hover:text-primary transition-colors" href="/ozel-tasarim">Özel Tasarım</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/create" className="hidden sm:flex min-w-[120px] items-center justify-center rounded-full h-12 px-6 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-transform">
            <span>Fotoğraf Yükle</span>
          </Link>
          <Link href="/account/login" className="flex size-12 items-center justify-center rounded-full bg-slate-200 text-slate-700" aria-label="Profile">
            <span className="material-symbols-outlined notranslate" translate="no">person</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="soft-gradient px-6 lg:px-20 py-12 lg:py-24 rounded-b-xl overflow-hidden">
          <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="flex flex-col gap-4">
                <span className="bg-secondary text-slate-900 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest w-fit">Magical Custom Toys</span>
                <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                  Turn Yourself Into a <span className="text-primary">Fun 3D Figure!</span>
                </h1>
                <p className="text-slate-600 text-lg lg:text-xl font-medium leading-relaxed max-w-[500px]">
                  Personalized 3D collectible toys created from your favorite photos. Safe, durable, and uniquely yours.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/create" className="flex min-w-[200px] items-center justify-center rounded-full h-14 px-8 bg-primary text-white text-lg font-bold shadow-xl shadow-primary/40 hover:-translate-y-1 transition-all">
                  <span>Fotoğrafını Yükle</span>
                </Link>
                <Link href="/products" className="flex min-w-[160px] items-center justify-center rounded-full h-14 px-8 bg-white border-2 border-slate-200 text-slate-700 text-lg font-bold hover:bg-slate-50 transition-colors">
                  <span>Daha Fazla</span>
                </Link>
              </div>
            </div>
            <div className="relative order-1 lg:order-2 flex justify-center items-center">
              <div className="w-full aspect-square rounded-full bg-white/40 absolute blur-3xl scale-125" />
              <div className="relative w-full aspect-square bg-center bg-no-repeat bg-contain rounded-xl" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRqWzrLVK8JJMjehY-iMeQjI8Hq9bjzIMD7MO8RKpaF4ZVcSMTOOaHXJ4UwqsE9P6XxW5X1sIpkIiwEtvVuFKf9tFZnDz7IQ9hAjnEknnRZiYiT2nJRfzgZ0ia5VnVxywTVIiaXa40kMB3DyXFcw-M-zD7aeuTZaELiqclmGJFORHchJwe-kXJqZrFRI0J_APCWbDP-R5j8meELO736Uf4lRP-xYYAinjLj598362-_vWvh6K96GX-pvBN1aV20pXqPbMsMKUQBlAv')" }} />
            </div>
          </div>
        </section>

        <section className="px-6 lg:px-20 py-20">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16 flex flex-col gap-4">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight">How it works</h2>
              <p className="text-slate-500 text-lg">Creating your custom 3D figure is as easy as 1-2-3!</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {["Upload Photo", "We Design", "Printed & Shipped"].map((title, idx) => (
                <article key={title} className="group p-8 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all text-center">
                  <div className={`size-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors ${idx === 1 ? "bg-secondary/20 text-slate-900 group-hover:bg-secondary" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"}`}>
                    <span className="material-symbols-outlined text-4xl notranslate" translate="no">{idx === 0 ? "add_a_photo" : idx === 1 ? "magic_button" : "local_shipping"}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{title}</h3>
                  <p className="text-slate-500">{idx === 0 ? "Snap a clear photo of your face or a friend's. We do the rest!" : idx === 1 ? "Our expert artists transform your photo into a custom 3D character." : "We print your toy with safe materials and ship it to your doorstep."}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 lg:px-20 py-20 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16 flex flex-col gap-4">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight">Browse by Category</h2>
              <p className="text-slate-500 text-lg">Choose the style that matches your personality!</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link key={category.title} href="/products" className="block">
                  <article className={`group relative flex flex-col items-center justify-center p-8 rounded-xl overflow-hidden aspect-square cursor-pointer hover:scale-[1.02] transition-transform ${category.className}`}>
                    <div className="absolute -right-4 -bottom-4 size-32 bg-white/10 rounded-full blur-2xl" />
                    <span className="material-symbols-outlined text-7xl mb-4 relative z-10 opacity-90 notranslate" translate="no">{category.icon}</span>
                    <h3 className="text-2xl font-black relative z-10">{category.title}</h3>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 lg:px-20 py-20 bg-slate-100">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-black tracking-tight">Featured Styles</h2>
                <p className="text-slate-500">Pick your favorite universe!</p>
              </div>
              <Link href="/products" className="text-primary font-bold flex items-center gap-2 group">
                Tümünü Gör <span className="material-symbols-outlined notranslate group-hover:translate-x-1 transition-transform" translate="no">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((item) => (
                <Link key={item.name} href="/products" className="block">
                  <article className="flex flex-col gap-4 group">
                    <div className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-xl shadow-lg group-hover:scale-[1.02] transition-transform overflow-hidden" style={{ backgroundImage: `url('${item.image}')` }} />
                    <div>
                      <p className="text-lg font-bold group-hover:text-primary transition-colors">{item.name}</p>
                      <p className="text-primary font-bold">{item.price}</p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 lg:px-20 py-16">
          <div className="max-w-[1200px] mx-auto bg-primary rounded-xl p-12 lg:p-20 text-center flex flex-col items-center gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 size-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 size-48 bg-secondary/20 rounded-full translate-y-1/2 -translate-x-1/2" />
            <h2 className="text-4xl lg:text-6xl font-black text-white relative z-10">Ready to meet your 3D self?</h2>
            <p className="text-white/80 text-xl lg:text-2xl max-w-2xl relative z-10">Start your adventure today and create a one-of-a-kind collectible toy that looks just like you!</p>
            <Link href="/create" className="relative z-10 flex min-w-[240px] items-center justify-center rounded-full h-16 px-10 bg-secondary text-slate-900 text-xl font-black shadow-xl hover:scale-105 transition-transform">
              <span>Hemen Başla</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="px-6 lg:px-20 py-12 border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-12">
          <section className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl notranslate" translate="no">toys</span>
              </div>
              <h2 className="text-primary text-xl font-black">FiggyFun</h2>
            </div>
            <p className="text-slate-500 max-w-xs">Making childhood memories tangible with the magic of 3D printing.</p>
            <div className="flex gap-4">
              {["share", "favorite", "chat"].map((icon) => (
                <div key={icon} className="size-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <span className="material-symbols-outlined notranslate" translate="no">{icon}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <section className="flex flex-col gap-4"><h4 className="font-bold">Explore</h4><Link className="text-slate-500 hover:text-primary" href="/products">Styles</Link><Link className="text-slate-500 hover:text-primary" href="/cart">Gift Cards</Link><Link className="text-slate-500 hover:text-primary" href="/products">Gallery</Link></section>
            <section className="flex flex-col gap-4"><h4 className="font-bold">Support</h4><Link className="text-slate-500 hover:text-primary" href="/">Help Center</Link><Link className="text-slate-500 hover:text-primary" href="/">Shipping</Link><Link className="text-slate-500 hover:text-primary" href="/">Returns</Link></section>
            <section className="flex flex-col gap-4"><h4 className="font-bold">Legal</h4><Link className="text-slate-500 hover:text-primary" href="/">Privacy</Link><Link className="text-slate-500 hover:text-primary" href="/">Terms</Link><Link className="text-slate-500 hover:text-primary" href="/">Safety</Link></section>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-sm">
          © 2026 FiggyFun. Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}


