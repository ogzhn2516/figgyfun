import Link from "next/link";
import { prisma } from "@/lib/db";
import { AddToCartButton } from "@/components/AddToCartButton";
import { exploreProducts } from "@/data/explore-products";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let name = "Ürün";
  let description = "FiggyFun'da kişiselleştirilmiş 3D figürler.";
  try {
    const product = await prisma.product.findUnique({ where: { slug }, select: { name: true, description: true } });
    if (product) {
      name = product.name;
      description = product.description;
    }
  } catch {
    const staticProduct = exploreProducts.find((p) => p.id === slug);
    if (staticProduct) name = staticProduct.name;
  }
  return {
    title: `${name} | FiggyFun`,
    description,
  };
}

const galleryDefaults = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCquSChXunCaFgFOTV5HwW9V1zJn8hPkg4GwYL0NTxzLddAZw8fzbwIg10ob5qm6X9U8ntEEp1NN1AHKALMy6nL-0cmfkoVM4DH2eO9ZikwWWMPwGhrMQwHyFF4078JOgRowcVY1Tw3M6G5LVZCNWQLqlbqr-9D_Hq5Fjxv2m4XGp6UKpdxYzM4D3NfwmcFShEK_f2KSoEg22z5B3kmY5sEPXTeNWD8NZgQXtfIYZr_j0m7Mw8lXBtg0sVVAGZzbRxegH1REGGjdYUE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBhHMx5pPeL76voep-CXyYLZ7uUVXuPl_GlgsBpFER1wyx25fn69jrnVSK08x-0likV2E30CDuDPV0fMZc-BEm135m8g6qaQb_fbQpqEmvwxyR5ulAdhpherpVxOrX5AevhZENjjZgYOuvqO92gQBub0WQhEY0dSZsDQa5Sahd1dMOla5M2kcWzlpJMuHjV1yALFVFeV-btSiHL256t3va0pxgQxs3hRJ7uZszfVVOloqoRfpqX-1n0UoXt0RJebGBc9eaUWhxm3t5V",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBO4C9PowkTU1RVjugw0E0LhYoj6jNg97Fhqu8yOtyz6NQOBiunOSZthqxFlHD97T8Aawsb39PFq73naQC_wUYg_M0XfGI0NC0O58dPTGfv_cYst61ZARMYMOxc1VCwujYGadnIrefyQBQRqYItNcCb31btCoiAIRa0BlbamsW5pxB66SXRMSy-GcdNq6zfBr3UdSaVWo3LXXCyZCcVLvbUsivqxQjsLYoacq-ZjKAbr5XQyNgr0sJ89kYUwct4jRQRtsZEA8cTM7M1",
];

const relatedDefaults = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAAi1w5b8FHxgR2VPQSrCnMkVpBqiAWxyMk4Xt4H2OmiI1JthJJRKvPPRJi7lhLPA5s8jyZttC8fuFE_njiENCK55HeJrp0HBe5TFao9a9SBttpMsqworfgWn9waBvsj7_FLFZ2JEUquAjL2dyBCt3EjakUoLZWf0j0dTeUVoJ-RRt2ZLDzg0NMLlTfs5YOCvilQD7JtJ8ckmsn-9LlSEVgmPcrpYgj_92b3dkix4vco2ZnmYf1t7mR5vOSW2D7VqKf29BIrqC-z1xo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDlwR2DVGGSM5idqdkLZC-9ldpZE0bYUt403KYnqEgLQh9NqVe5dmIALdVwOw0eKOvxJu1ktus9wfctFARGrB1OmjmspUOENW8_G3q-QqVvzuIQPe_-RxaVIiGAz6oi2l_yumHVvCT5ivI790Pkd_VmZazqK_36i3SG0fHZseRvQCxFSVTILRsDCcvOJYHrCMTDeytwBTHp0v00VAx_C-Jc-yKqbpVpZVcKCGbGDpsyhGb3fj3t9UyItTiWUpwVXa5it3galSwko7jw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDPWP5yKebI4-Lw0ClwnIwr2VQA8VLH_XHw9wz3dXaU6qI1C5TckyJYXlCahUeFeBbkZsTPVzXJo8DNBJiOgC6-imQeVJ5lwt8Cdkj_qmmts-UrhcRk47m6PgQxzAd9aFGRwF9Q0uyYR0YDDBl8kq6PQCtVGvDLs1Gv-pvpSVSvUgDYnJcEARoqkNaP_6DpyxzPFguMBXU7YkVWchwOVcKl2aakhPEuZdMdNkmfQyVTri6j2WER5Yyd-4OdH_Imm6YHqnJLj-gxsI-G",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuByEH8ugdWWLZFFuEZ3PH8hN1qWvfEpAyw6tvrYkTDL_QhjyBYWsKqQ5Mj8k95ztwxzV8DB2I7SiImryQXxLf3WuvTht0YUMWnE7lVMz-9gpJs_qq6Zk-Obnr5s-7mWxlwI1d35v1e4P5VIxHnG29eL-_DjZgC41mZZNiQW58Qkd0mLiUNiJSsfYf5_MFCdzwY5piDMmSk9O7xWxCRO__cl1Gy7JCBx0eiyyM9pyrCniZNJ_umVxBPA0LAplBBX0tLxQyxjxzyWx80x",
];

type ProductData = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  images: { url: string }[];
  options: { type: string; name: string; priceDelta: number }[];
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  // Try DB first, fallback to static data
  let product: ProductData | null = null;
  let relatedProducts: { name: string; price: string; image: string; slug?: string }[] = [];

  try {
    const [dbProduct, dbRelated] = await Promise.all([
      prisma.product.findUnique({
        where: { slug },
        include: { images: { orderBy: { sortOrder: "asc" } }, options: true },
      }),
      prisma.product.findMany({
        where: { active: true, NOT: { slug } },
        include: { images: { orderBy: { sortOrder: "asc" } } },
        take: 4,
      }),
    ]);

    if (dbProduct && dbProduct.active) {
      product = {
        id: dbProduct.id,
        name: dbProduct.name,
        description: dbProduct.description,
        basePrice: Number(dbProduct.basePrice),
        images: dbProduct.images.map((img) => ({ url: img.url })),
        options: dbProduct.options.map((opt) => ({ type: opt.type, name: opt.name, priceDelta: Number(opt.priceDelta) })),
      };
      relatedProducts = dbRelated.map((item, idx) => ({
        name: item.name,
        price: `₺${Number(item.basePrice).toFixed(2)}`,
        image: item.images[0]?.url || relatedDefaults[idx % relatedDefaults.length],
        slug: item.slug,
      }));
    }
  } catch {
    // DB unreachable — try static fallback
  }

  // Fallback to static data if DB didn't return anything
  if (!product) {
    const staticProduct = exploreProducts.find((p) => p.id === slug);
    if (!staticProduct) {
      const { notFound } = await import("next/navigation");
      notFound();
      return null as never; // notFound() throws, this line is unreachable but satisfies TypeScript
    }

    const priceNum = parseFloat(staticProduct.price.replace(/[^0-9.]/g, "")) || 29.99;
    product = {
      id: staticProduct.id,
      name: staticProduct.name,
      description: `${staticProduct.series} koleksiyonundan ${staticProduct.name}. Kişiselleştirilmiş 3D figürünüzü oluşturun.`,
      basePrice: priceNum,
      images: [{ url: staticProduct.image }],
      options: [],
    };

    // Related products from static data
    relatedProducts = exploreProducts
      .filter((p) => p.id !== slug)
      .slice(0, 4)
      .map((p, idx) => ({
        name: p.name,
        price: p.price,
        image: p.image,
        slug: p.id,
      }));
  }

  // Fill related fallbacks if empty
  if (relatedProducts.length === 0) {
    const fallbackNames = ["Custom Pet Mini", "Family Portrait Set", "Sports Star Series", "Illuminated Display Case"];
    const fallbackPrices = ["₺59.00", "₺149.00", "₺79.00", "₺35.00"];
    relatedProducts = fallbackNames.map((name, idx) => ({
      name,
      price: fallbackPrices[idx],
      image: relatedDefaults[idx % relatedDefaults.length],
    }));
  }

  const mainImage = product.images[0]?.url || relatedDefaults[0];
  const thumbnails = [mainImage, ...galleryDefaults].slice(0, 4);

  return (
    <div className="bg-background-light font-display text-slate-900">
      <main className="max-w-7xl mx-auto px-4 md:px-20 py-10">
        <nav className="flex items-center gap-2 mb-8 text-sm text-slate-500" aria-label="Breadcrumb">
          <Link className="hover:text-primary" href="/">Ana Sayfa</Link>
          <span className="material-symbols-outlined text-xs notranslate" translate="no">chevron_right</span>
          <Link className="hover:text-primary" href="/products">Figürler</Link>
          <span className="material-symbols-outlined text-xs notranslate" translate="no">chevron_right</span>
          <span className="text-slate-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <section className="space-y-6">
            <div className="aspect-square rounded-xl bg-white shadow-sm border border-primary/5 overflow-hidden flex items-center justify-center relative group">
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md z-10 cursor-pointer text-primary">
                <span className="material-symbols-outlined notranslate" translate="no">zoom_in</span>
              </div>
              <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${mainImage}')` }} />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {thumbnails.map((image, index) => (
                <div key={image + index} className={`aspect-square rounded-lg ${index === 0 ? "border-2 border-primary" : "border border-primary/10 hover:border-primary"} overflow-hidden cursor-pointer transition-colors bg-white`}>
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }} />
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined notranslate" translate="no">star</span>
                  ))}
                </div>
                <span className="text-sm font-medium text-slate-500">(128 değerlendirme)</span>
              </div>
              <h2 className="text-4xl font-black leading-tight mb-4">{product.name}</h2>
              <p className="text-lg text-slate-600">{product.description}</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold">Boyut Seçin</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["10 cm", "Klasik", true],
                  ["15 cm", "Deluxe", false],
                  ["20 cm", "Premium", false],
                ].map(([size, label, selected]) => (
                  <label key={String(size)} className={`relative flex flex-col items-center justify-center p-4 ${selected ? "border-2 border-primary bg-primary/5" : "border border-slate-200 hover:border-primary/50"} rounded-xl cursor-pointer`}>
                    <input defaultChecked={Boolean(selected)} className="hidden" name="size" type="radio" />
                    <span className="text-sm font-bold">{size}</span>
                    <span className="text-xs text-slate-500">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold">Stil Seçin</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  ["shield_person", true],
                  ["rocket_launch", false],
                  ["sports_soccer", false],
                  ["palette", false],
                ].map(([icon, selected]) => (
                  <div key={String(icon)} className={`w-16 h-16 rounded-full ${selected ? "border-2 border-primary ring-4 ring-primary/10" : "border border-slate-200 hover:border-primary"} p-1 bg-white cursor-pointer`}>
                    <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center">
                      <span className={`material-symbols-outlined notranslate ${selected ? "text-primary" : "text-slate-400"}`} translate="no">{icon}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold">Fotoğrafınızı Yükleyin</h3>
              <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-white hover:bg-primary/5 transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary notranslate" translate="no">add_a_photo</span>
                </div>
                <p className="text-sm font-semibold mb-1">Yüklemek için tıklayın veya sürükleyin</p>
                <p className="text-xs text-slate-500">PNG, JPG veya JPEG (maks. 10MB)</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-medium text-slate-600">Tahmini Toplam:</span>
                <span className="text-3xl font-black leading-none">₺{product.basePrice.toFixed(2)}</span>
              </div>
              <AddToCartButton productId={product.id} basePrice={product.basePrice} />
              <div className="flex items-center justify-center gap-6 mt-6">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="material-symbols-outlined text-green-500 text-sm notranslate" translate="no">check_circle</span>
                  Güvenli Ödeme
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="material-symbols-outlined text-green-500 text-sm notranslate" translate="no">local_shipping</span>
                  7-10 Günde Kargo
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Sıkça Sorulan Sorular</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <button className="w-full px-6 py-5 flex items-center justify-between text-left group">
                <span className="font-bold group-hover:text-primary transition-colors">3D baskı ne kadar sürer?</span>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors notranslate" translate="no">expand_more</span>
              </button>
              <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4">
                Her figür ustalarımız tarafından dikkatle basılır ve elle işlenir. Bu süreç genellikle 5-7 iş günü sürer, ardından standart kargo ile kapınıza teslim edilir.
              </div>
            </div>
            {["En iyi hangi tür fotoğraf çalışır?", "Özel bir poz seçebilir miyim?"].map((q) => (
              <div key={q} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <button className="w-full px-6 py-5 flex items-center justify-between text-left group">
                  <span className="font-bold group-hover:text-primary transition-colors">{q}</span>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors notranslate" translate="no">expand_more</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 mb-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Daha Fazla Keşfet</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item, idx) => (
              <Link key={`${item.name}-${idx}`} href={item.slug ? `/products/${item.slug}` : "/products"} className="block group cursor-pointer">
                <div className="aspect-square rounded-xl bg-white mb-4 overflow-hidden border border-primary/5 shadow-sm group-hover:shadow-md transition-all">
                  <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url('${item.image}')` }} />
                </div>
                <h4 className="font-bold group-hover:text-primary transition-colors">{item.name}</h4>
                <p className="text-sm text-slate-500">{item.price}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
