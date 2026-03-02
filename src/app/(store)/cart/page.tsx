import Link from "next/link";
import { getOrCreateCart } from "@/lib/cart";
import { CartPageClient } from "@/components/CartPageClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sepetim | FiggyFun",
  description: "FiggyFun sepetinizi görüntüleyin ve siparişinizi tamamlayın.",
};

export default async function CartPage() {
  let cartItems: { id: string; quantity: number; unitPrice: unknown; product: { name: string; slug: string; images: { url: string }[] } }[] = [];
  try {
    const cart = await getOrCreateCart();
    cartItems = cart.items;
  } catch {
    // DB unreachable — show empty cart
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.unitPrice) * item.quantity,
    0
  );

  const serializedItems = cartItems.map((item) => ({
    id: item.id,
    quantity: item.quantity,
    unitPrice: String(item.unitPrice),
    product: {
      name: item.product.name,
      slug: item.product.slug,
      images: item.product.images.map((img) => ({ url: img.url })),
    },
  }));

  return (
    <div className="max-w-[1280px] mx-auto w-full px-6 md:px-20 py-8 lg:py-12">
      <div className="flex items-center gap-2 mb-8">
        <Link className="text-primary text-sm font-bold hover:underline" href="/">
          Ana Sayfa
        </Link>
        <span className="material-symbols-outlined text-slate-400 text-sm notranslate" translate="no">
          chevron_right
        </span>
        <span className="text-slate-400 text-sm font-medium">Sepetim</span>
      </div>

      <h1 className="text-slate-900 text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-10">
        Sepetiniz
      </h1>

      <CartPageClient initialItems={serializedItems} initialSubtotal={subtotal} />
    </div>
  );
}
