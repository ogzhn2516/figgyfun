import { ExploreSidebar } from "@/components/explore/ExploreSidebar";
import { ExploreProductCard } from "@/components/explore/ExploreProductCard";
import { exploreProducts } from "@/data/explore-products";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mağaza | FiggyFun",
  description: "Kişiselleştirilmiş 3D figür koleksiyonumuzu keşfedin.",
};

export default async function ProductsPage() {
  // Try to load products from DB, fallback to static data if DB is empty or unreachable
  let dbProducts: { slug: string; name: string; basePrice: unknown; images: { url: string }[] }[] = [];
  try {
    dbProducts = await prisma.product.findMany({
      where: { active: true },
      include: { images: { orderBy: { sortOrder: "asc" as const } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // DB unreachable — use static fallback
  }

  const hasDbProducts = dbProducts.length > 0;

  const displayProducts = hasDbProducts
    ? dbProducts.map((p) => ({
      id: p.slug,
      name: p.name,
      price: `₺${Number(p.basePrice).toFixed(2)}`,
      series: "FiggyFun Koleksiyonu",
      rating: "4.8",
      reviews: "0 değerlendirme",
      image: p.images[0]?.url || "",
      imageAlt: p.name,
      gradient: "from-primary/10 to-accent-turquoise/20",
    }))
    : exploreProducts;

  return (
    <div className="layout-container flex flex-col min-h-screen">

      <main className="max-w-[1440px] mx-auto w-full flex flex-col md:flex-row gap-8 p-6 md:p-10">
        <ExploreSidebar />

        <section className="flex-1" aria-label="Product listing">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {displayProducts.length} figür gösteriliyor
              </h2>
              <div className="flex gap-2 mt-2">
                <span className="bg-primary/10 text-primary text-[10px] font-black uppercase px-2 py-1 rounded">
                  {hasDbProducts ? "Veritabanından" : "Örnek Veri"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 border border-primary/5 shadow-sm">
              <span className="text-xs font-bold text-slate-400">Görünüm:</span>
              <button className="text-primary text-xl" aria-label="Grid layout">
                <span className="material-symbols-outlined notranslate" translate="no">grid_view</span>
              </button>
              <button className="text-slate-300 text-xl" aria-label="List layout">
                <span className="material-symbols-outlined notranslate" translate="no">view_list</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {displayProducts.map((product) => (
              <ExploreProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}


