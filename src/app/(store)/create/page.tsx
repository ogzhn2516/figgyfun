import { prisma } from "@/lib/db";
import { CreateFigureFlow } from "@/components/CreateFigureFlow";

export const dynamic = "force-dynamic";

export default async function CreatePage() {
  let products: { id: string; name: string; basePrice: unknown; options: { id: string; type: "STYLE" | "SIZE" | "FINISH" | "BASE" | "ADDON"; name: string; priceDelta: unknown }[] }[] = [];
  let dbUnavailable = false;

  try {
    products = await prisma.product.findMany({
      where: { active: true },
      include: { options: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    dbUnavailable = true;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Create Your Figure</h1>
      {dbUnavailable ? (
        <p className="text-sm font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
          Veritabanına bağlanılamadı. Sayfa açıldı ama ürün listesi şu an yüklenemiyor.
        </p>
      ) : null}
      <CreateFigureFlow
        products={products.map((product) => ({
          id: product.id,
          name: product.name,
          basePrice: Number(product.basePrice),
          options: product.options.map((option) => ({
            id: option.id,
            type: option.type,
            name: option.name,
            priceDelta: Number(option.priceDelta),
          })),
        }))}
      />
    </div>
  );
}
