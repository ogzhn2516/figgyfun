"use client";

import { useMemo, useState } from "react";

type Option = {
  id: string;
  type: "STYLE" | "SIZE" | "FINISH" | "BASE" | "ADDON";
  name: string;
  priceDelta: number;
};

type Product = {
  id: string;
  name: string;
  basePrice: number;
  options: Option[];
};

type Props = {
  products: Product[];
};

const fallbackStyles = ["Chibi Stili", "Funko Stili", "Pixar Stili", "Action Figür", "Roma Büstü", "Anime Stili"];

export function CreateFigureFlow({ products }: Props) {
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [isDark, setIsDark] = useState(true);

  const selectedProduct = useMemo(() => products.find((p) => p.id === productId), [products, productId]);
  const styleOptions = useMemo(() => {
    const fromProduct = (selectedProduct?.options ?? []).filter((o) => o.type === "STYLE");
    if (fromProduct.length) return fromProduct.map((o) => o.name);
    return fallbackStyles;
  }, [selectedProduct]);

  async function uploadPhoto(photo: File) {
    const fd = new FormData();
    fd.append("kind", "FRONT");
    fd.append("file", photo);

    const res = await fetch("/api/uploads", { method: "POST", body: fd });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      throw new Error(json.error || "Photo upload failed");
    }
  }

  async function addToCart() {
    if (!selectedProduct) {
      throw new Error("Ürün bulunamadı.");
    }

    const selectedOption = (selectedProduct.options || []).find(
      (o) => o.type === "STYLE" && o.name === selectedStyle,
    );

    const selectedOptions = selectedOption
      ? [{ type: selectedOption.type, name: selectedOption.name, priceDelta: selectedOption.priceDelta }]
      : [];

    const unitPrice = selectedProduct.basePrice + selectedOptions.reduce((sum, o) => sum + o.priceDelta, 0);

    const res = await fetch("/api/cart/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: selectedProduct.id,
        quantity: 1,
        selectedOptions,
        unitPrice,
      }),
    });

    if (!res.ok) {
      throw new Error("Sepete eklenemedi");
    }
  }

  async function onCreate() {
    setStatus("");
    if (!file) {
      setStatus("Lütfen önce bir fotoğraf seç.");
      return;
    }
    if (!selectedStyle) {
      setStatus("Lütfen bir stil seç.");
      return;
    }

    try {
      setIsSubmitting(true);
      await uploadPhoto(file);
      await addToCart();
      setStatus("Hazır! Fotoğraf yüklendi ve ürün sepete eklendi.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "İşlem başarısız.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={`${isDark ? "bg-[#4B2CBF] text-white" : "bg-[#F8FAFC] text-slate-900"} min-h-screen transition-colors duration-300`}>
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <header className="text-center mb-16">
          <h1 className="font-display text-6xl md:text-8xl italic uppercase tracking-tighter mb-4 flex items-center justify-center gap-4">
            <span>3D FİGÜR</span>
            <span className="bg-[#FFD84D] text-[#2A1478] px-4 py-1 rounded-xl shadow-[0_0_20px_rgba(255,216,77,0.4)]">AI</span>
          </h1>
          <p className={`${isDark ? "text-slate-300" : "text-slate-600"} max-w-2xl mx-auto text-lg md:text-xl font-medium opacity-80`}>
            Yapay zeka ile fotoğraflarınızı karikatürize edin. Saniyeler içinde kendi koleksiyon figürünüzü tasarlayın.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <section className="p-8 md:p-10 rounded-xl flex flex-col gap-12 border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 bg-[#FFD84D] text-[#2A1478] font-display text-xl flex items-center justify-center rounded-lg">1</span>
                <h2 className="font-display text-2xl italic uppercase tracking-wide">FOTOĞRAF YÜKLE</h2>
              </div>
              <label className="relative group block">
                <div className="w-full h-64 border-2 border-dashed border-white/20 rounded-xl bg-black/10 flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-all duration-300 group-hover:border-[#38E0C4]">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                    <span className="material-symbols-outlined text-[#38E0C4] text-3xl notranslate" translate="no">photo_camera</span>
                  </div>
                  <h3 className="font-display text-lg mb-1 italic">GÖRSEL SEÇ</h3>
                  <p className="text-sm text-slate-300">Yüzünüzün net olduğu bir fotoğraf</p>
                  {file ? <p className="mt-2 text-xs text-[#38E0C4] font-bold">{file.name}</p> : null}
                </div>
                <input className="hidden" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              </label>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 bg-[#FFD84D] text-[#2A1478] font-display text-xl flex items-center justify-center rounded-lg">2</span>
                <h2 className="font-display text-2xl italic uppercase tracking-wide">STİLİNİ SEÇ</h2>
              </div>

              <div className="mb-2">
                <select
                  className="w-full rounded-xl bg-[#2A1478] border border-white/15 p-3 text-sm"
                  value={productId}
                  onChange={(e) => {
                    setProductId(e.target.value);
                    setSelectedStyle("");
                  }}
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styleOptions.map((style) => {
                  const active = selectedStyle === style;
                  return (
                    <button
                      key={style}
                      className={`p-4 rounded-xl text-[10px] md:text-xs font-display italic uppercase transition-all shadow-lg ${
                        active
                          ? "bg-[#2A1478] border border-[#38E0C4] text-[#38E0C4] shadow-[0_0_20px_rgba(56,224,196,0.3)]"
                          : "bg-[#361E96] border border-white/10 hover:border-[#38E0C4] hover:text-[#38E0C4]"
                      }`}
                      onClick={() => setSelectedStyle(style)}
                      type="button"
                    >
                      {style}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              className="w-full bg-[#38E0C4] text-[#2A1478] py-5 rounded-xl font-display text-xl italic uppercase tracking-wider shadow-[0_0_20px_rgba(56,224,196,0.3)] hover:brightness-110 transition-all flex items-center justify-center gap-3 disabled:opacity-60"
              disabled={isSubmitting}
              onClick={onCreate}
              type="button"
            >
              <span className="material-symbols-outlined notranslate" translate="no">auto_fix_high</span>
              {isSubmitting ? "Oluşturuluyor..." : "Oluşturmaya Başla"}
            </button>
            {status ? <p className="text-sm font-bold text-[#FFD84D]">{status}</p> : null}
          </section>

          <section className="relative bg-[#2A1478]/70 rounded-xl border border-white/5 flex items-center justify-center min-h-[500px] overflow-hidden group">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#38E0C4]/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FFD84D]/10 rounded-full blur-3xl"></div>
            </div>
            <div className="text-center relative z-10 p-12 animate-[float_6s_ease-in-out_infinite]">
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/40 text-6xl notranslate" translate="no">auto_awesome</span>
                </div>
              </div>
              <h2 className="font-display text-4xl italic uppercase mb-4 text-white/80 leading-tight">HAYALİN BURADA <br /> DOĞACAK</h2>
              <p className="text-slate-300 font-medium italic opacity-60">Adımları tamamlayarak yapay zekayı uyandır!</p>
            </div>
            <div className="absolute top-6 right-6 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#38E0C4] opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFD84D] opacity-50"></div>
            </div>
          </section>
        </div>

        <footer className="mt-20 text-center opacity-40 hover:opacity-100 transition-opacity">
          <p className="text-sm">© 2024 FiggyFun AI Creator. Crafted for toy collectors.</p>
        </footer>
      </main>

      <button
        className="fixed bottom-6 right-6 w-12 h-12 bg-white shadow-2xl rounded-full flex items-center justify-center text-[#2A1478] border border-white/10 z-50"
        onClick={() => setIsDark((v) => !v)}
        type="button"
      >
        <span className="material-symbols-outlined notranslate" translate="no">{isDark ? "light_mode" : "dark_mode"}</span>
      </button>
    </div>
  );
}
