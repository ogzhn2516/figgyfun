import { PrismaClient, ProductOptionType, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@figgyfun.local";
  const adminPassword = "Admin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: Role.ADMIN, passwordHash, name: "Admin" },
    create: {
      email: adminEmail,
      name: "Admin",
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const products = [
    {
      name: "Classic Figgy Figure",
      slug: "classic-figgy-figure",
      description: "Custom figure with a clean base style.",
      basePrice: "79.00",
      image: "/uploads/sample/classic.png",
    },
    {
      name: "Premium Figgy Figure",
      slug: "premium-figgy-figure",
      description: "Premium finish and detailed customization.",
      basePrice: "129.00",
      image: "/uploads/sample/premium.png",
    },
  ];

  for (const p of products) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        basePrice: p.basePrice,
        active: true,
      },
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        basePrice: p.basePrice,
        active: true,
      },
    });

    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productOption.deleteMany({ where: { productId: product.id } });

    await prisma.productImage.create({
      data: { productId: product.id, url: p.image, sortOrder: 0 },
    });

    await prisma.productOption.createMany({
      data: [
        { productId: product.id, type: ProductOptionType.STYLE, name: "Realistic", priceDelta: "0" },
        { productId: product.id, type: ProductOptionType.STYLE, name: "Cartoon", priceDelta: "10" },
        { productId: product.id, type: ProductOptionType.SIZE, name: "Small", priceDelta: "0" },
        { productId: product.id, type: ProductOptionType.SIZE, name: "Large", priceDelta: "20" },
        { productId: product.id, type: ProductOptionType.FINISH, name: "Matte", priceDelta: "0" },
        { productId: product.id, type: ProductOptionType.FINISH, name: "Gloss", priceDelta: "8" },
        { productId: product.id, type: ProductOptionType.BASE, name: "Standard", priceDelta: "0" },
        { productId: product.id, type: ProductOptionType.BASE, name: "Premium", priceDelta: "12" },
        { productId: product.id, type: ProductOptionType.ADDON, name: "Nameplate", priceDelta: "5" },
      ],
    });
  }

  console.log("Seed completed.");
  console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
