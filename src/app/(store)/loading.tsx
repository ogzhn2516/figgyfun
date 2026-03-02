export default function StoreLoading() {
    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
                    <span className="material-symbols-outlined text-3xl text-primary animate-spin notranslate" translate="no">
                        progress_activity
                    </span>
                </div>
                <p className="text-slate-500 font-medium animate-pulse">Yükleniyor...</p>
            </div>
        </div>
    );
}
