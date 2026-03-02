import { promises as fs } from "fs";
import path from "path";

export type CategoryItem = {
    id: string;
    title: string;
    icon: string;
    link: string;
    imageUrl: string;
    bgColor: string;
    sortOrder: number;
};

const DATA_FILE = path.join(process.cwd(), "src/data/categories.json");

const defaultCategories: CategoryItem[] = [
    { id: "funko", title: "Funko Style", icon: "mood", link: "/products", imageUrl: "", bgColor: "bg-purple-500 text-white", sortOrder: 0 },
    { id: "chibi", title: "Chibi Style", icon: "sentiment_satisfied", link: "/products", imageUrl: "", bgColor: "bg-yellow-400 text-slate-900", sortOrder: 1 },
    { id: "realistic", title: "Realistic", icon: "emoji_people", link: "/products", imageUrl: "", bgColor: "bg-emerald-400 text-white", sortOrder: 2 },
    { id: "vinyl", title: "Vinyl", icon: "cruelty_free", link: "/products", imageUrl: "", bgColor: "bg-pink-400 text-white", sortOrder: 3 },
];

export async function getCategories(): Promise<CategoryItem[]> {
    try {
        const raw = await fs.readFile(DATA_FILE, "utf-8");
        const data = JSON.parse(raw) as CategoryItem[];
        return data.sort((a, b) => a.sortOrder - b.sortOrder);
    } catch {
        // File doesn't exist yet — return defaults
        return defaultCategories;
    }
}

export async function saveCategories(categories: CategoryItem[]): Promise<void> {
    await fs.writeFile(DATA_FILE, JSON.stringify(categories, null, 2), "utf-8");
}

export function generateId(): string {
    return Math.random().toString(36).slice(2, 10);
}
