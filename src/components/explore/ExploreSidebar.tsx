export function ExploreSidebar() {
  const styleOptions: Array<{ label: string; checked: boolean }> = [
    { label: "Funko Style", checked: true },
    { label: "Chibi Mini", checked: false },
    { label: "Action Hero", checked: false },
    { label: "Fantasy Creature", checked: false },
  ];

  return (
    <aside className="w-full md:w-72 shrink-0 space-y-8">
      <section>
        <h1 className="text-3xl font-black text-slate-900 mb-2">Styles</h1>
        <p className="text-slate-500 text-sm">Personalize your 3D collectible toy collection</p>
      </section>

      <section className="space-y-6">
        <article className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-primary">
            <span className="material-symbols-outlined notranslate" translate="no">palette</span>
            <span className="font-bold">Toy Style</span>
          </div>
          <div className="space-y-3">
            {styleOptions.map(({ label, checked }) => (
              <label key={label} className="flex items-center gap-3 cursor-pointer group">
                <input
                  defaultChecked={checked}
                  className={`w-5 h-5 rounded-full border-2 ${checked ? "border-primary" : "border-primary/30"} text-primary focus:ring-primary transition-all`}
                  type="checkbox"
                />
                <span className="text-sm font-medium group-hover:text-primary">{label}</span>
              </label>
            ))}
          </div>
        </article>

        <article className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-accent-pink">
            <span className="material-symbols-outlined notranslate" translate="no">payments</span>
            <span className="font-bold">Price Range</span>
          </div>
          <div className="px-2">
            <div className="h-2 bg-slate-200 rounded-full relative">
              <div className="absolute left-1/4 right-1/4 h-full bg-accent-pink rounded-full" />
              <div className="absolute left-1/4 top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-accent-pink rounded-full shadow-md" />
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-accent-pink rounded-full shadow-md" />
            </div>
            <div className="flex justify-between mt-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
              <span>$10</span>
              <span>$50</span>
            </div>
          </div>
        </article>

        <article className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-accent-turquoise">
            <span className="material-symbols-outlined notranslate" translate="no">trending_up</span>
            <span className="font-bold">Sort By</span>
          </div>
          <select className="w-full bg-background-light border-none rounded-lg text-sm font-medium py-2 px-3 focus:ring-2 focus:ring-accent-turquoise" defaultValue="Most Popular">
            <option>Most Popular</option>
            <option>New Arrivals</option>
            <option>Lowest Price</option>
            <option>Highest Price</option>
          </select>
        </article>
      </section>
    </aside>
  );
}
