import { NextResponse } from "next/server";
import { getCategories, saveCategories, generateId } from "@/lib/categories";
import type { CategoryItem } from "@/lib/categories";

export async function GET() {
    const categories = await getCategories();
    return NextResponse.json({ categories });
}

export async function POST(request: Request) {
    const body = await request.json();
    const categories = await getCategories();

    if (body.action === "save") {
        // Update or create a single category
        const item: CategoryItem = {
            id: body.id || generateId(),
            title: body.title || "Yeni Kategori",
            icon: body.icon || "category",
            link: body.link || "/products",
            imageUrl: body.imageUrl || "",
            bgColor: body.bgColor || "bg-purple-500 text-white",
            sortOrder: body.sortOrder ?? categories.length,
        };

        const existingIdx = categories.findIndex((c) => c.id === item.id);
        if (existingIdx >= 0) {
            categories[existingIdx] = item;
        } else {
            categories.push(item);
        }

        await saveCategories(categories);
        return NextResponse.json({ category: item });
    }

    if (body.action === "delete") {
        const filtered = categories.filter((c) => c.id !== body.id);
        await saveCategories(filtered);
        return NextResponse.json({ ok: true });
    }

    if (body.action === "reorder") {
        // body.ids is an array of IDs in the new order
        const reordered = (body.ids as string[])
            .map((id, idx) => {
                const cat = categories.find((c) => c.id === id);
                return cat ? { ...cat, sortOrder: idx } : null;
            })
            .filter(Boolean) as CategoryItem[];
        await saveCategories(reordered);
        return NextResponse.json({ categories: reordered });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
