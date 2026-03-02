import { redirect } from "next/navigation";

export const metadata = {
  title: "Özel Tasarım | FiggyFun",
  description: "Kişiye özel figür tasarım çözümleri.",
};

export default function CustomDesignPage() {
  redirect("/create");
}
