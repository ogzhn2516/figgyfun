import { prisma } from "@/lib/db";
import { CreateFigureFlow } from "@/components/CreateFigureFlow";

export const dynamic = "force-dynamic";

export default async function AiCreatorPage() {
  let products: { id: string; name: string; basePrice: unknown; options: { id: string; type: "STYLE" | "SIZE" | "FINISH" | "BASE" | "ADDON"; name: string; priceDelta: unknown }[] }[] = [];

  try {
    products = await prisma.product.findMany({
      where: { active: true },
      include: { options: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    products = [];
  }

  return (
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
  );
}
