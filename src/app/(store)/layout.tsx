import { SessionProvider } from "@/components/providers/SessionProvider";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { StoreFooter } from "@/components/layout/StoreFooter";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light text-slate-900">
                <StoreHeader />
                <main className="flex-1">{children}</main>
                <StoreFooter />
            </div>
        </SessionProvider>
    );
}
