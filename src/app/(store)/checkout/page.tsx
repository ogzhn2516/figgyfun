import { getOrCreateCart } from "@/lib/cart";
import { CheckoutPageClient } from "@/components/CheckoutPageClient";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ödeme | FiggyFun",
  description: "Siparişinizi güvenle tamamlayın.",
};

export default async function CheckoutPage() {
  let cartItems: { unitPrice: unknown; quantity: number; product: { name: string; images: { url: string }[] } }[] = [];
  try {
    const cart = await getOrCreateCart();
    cartItems = cart.items;
  } catch {
    redirect("/cart");
  }

  if (!cartItems.length) {
    redirect("/cart");
  }

  const subtotal = cartItems.reduce(
    (sum: number, item: { unitPrice: unknown; quantity: number }) => sum + Number(item.unitPrice) * item.quantity,
    0
  );
  const firstItem = cartItems[0];

  return (
    <div className="flex flex-col items-center py-10 px-4">
      <CheckoutPageClient
        subtotal={subtotal}
        itemCount={cartItems.length}
        firstItemName={firstItem?.product.name || ""}
        firstItemImage={firstItem?.product.images[0]?.url || ""}
      />
    </div>
  );
}
