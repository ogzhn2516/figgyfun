import Link from "next/link";
import type { ExploreProduct } from "@/data/explore-products";

type Props = {
  product: ExploreProduct;
};

export function ExploreProductCard({ product }: Props) {
  return (
    <Link href={`/products/${product.id}`} className="block">
      <article className="group bg-white rounded-lg p-4 border border-primary/5 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
        <div className={`aspect-square rounded-xl bg-gradient-to-br ${product.gradient} overflow-hidden relative mb-4`}>
          <img alt={product.imageAlt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={product.image} />

          <div className={`absolute top-2 right-2 ${product.saleLabel ? "flex flex-col gap-2" : ""}`}>
            <span className="size-8 rounded-full bg-white/90 text-accent-pink flex items-center justify-center hover:bg-accent-pink hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm font-bold notranslate" translate="no">favorite</span>
            </span>
            {product.saleLabel ? <span className="bg-accent-pink text-white text-[10px] font-black px-2 py-1 rounded-full text-center">{product.saleLabel}</span> : null}
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="font-black text-lg group-hover:text-primary transition-colors">{product.name}</h3>
            {product.salePrice ? (
              <div className="flex flex-col items-end">
                <span className="text-accent-turquoise font-black">{product.price}</span>
                <span className="text-slate-400 text-[10px] line-through">{product.salePrice}</span>
              </div>
            ) : (
              <span className="text-accent-turquoise font-black">{product.price}</span>
            )}
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{product.series}</p>
          <div className="flex items-center gap-1 pt-2">
            <span className="material-symbols-outlined text-yellow-400 text-sm notranslate" translate="no">star</span>
            <span className="text-xs font-bold">{product.rating}</span>
            <span className="text-xs text-slate-400">({product.reviews})</span>
          </div>
        </div>

        <div className="w-full mt-4 bg-primary text-white font-bold py-2 rounded-lg group-hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm notranslate" translate="no">add_shopping_cart</span>
          Kişiselleştir
        </div>
      </article>
    </Link>
  );
}
