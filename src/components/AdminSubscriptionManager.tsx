"use client";

import { useMemo, useState } from "react";
import type { SubscriptionSettings } from "@/lib/subscription-settings";

type Props = {
  initialSettings: SubscriptionSettings;
};

export function AdminSubscriptionManager({ initialSettings }: Props) {
  const [rawJson, setRawJson] = useState(() => JSON.stringify(initialSettings, null, 2));
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const parsedPreview = useMemo(() => {
    try {
      return JSON.parse(rawJson) as SubscriptionSettings;
    } catch {
      return null;
    }
  }, [rawJson]);

  async function saveSettings() {
    setStatus("");

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      setStatus("JSON formatı hatalı. Kaydetmeden önce düzelt.");
      return;
    }

    setSaving(true);
    const res = await fetch("/api/admin/subscription", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
    });

    if (!res.ok) {
      setStatus("Kaydetme başarısız. JSON şemasını kontrol et.");
      setSaving(false);
      return;
    }

    const data = (await res.json()) as { settings: SubscriptionSettings };
    setRawJson(JSON.stringify(data.settings, null, 2));
    setStatus("Abonelik ayarları kaydedildi.");
    setSaving(false);
  }

  async function resetDefaults() {
    setSaving(true);
    setStatus("");

    const res = await fetch("/api/admin/subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset" }),
    });

    if (!res.ok) {
      setStatus("Varsayılan ayarlar yüklenemedi.");
      setSaving(false);
      return;
    }

    const data = (await res.json()) as { settings: SubscriptionSettings };
    setRawJson(JSON.stringify(data.settings, null, 2));
    setStatus("Varsayılan abonelik ayarları yüklendi.");
    setSaving(false);
  }

  function formatJson() {
    try {
      const formatted = JSON.stringify(JSON.parse(rawJson), null, 2);
      setRawJson(formatted);
      setStatus("JSON formatlandı.");
    } catch {
      setStatus("JSON formatı hatalı olduğu için düzenlenemedi.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-black tracking-tight">Abonelik İçerik Editörü</h2>
        <p className="mt-1 text-sm text-slate-500">
          Bu ekrandan indirim oranları, plan fiyatları, tüm metinler, buton yazıları ve SSS dahil abonelik sayfasındaki her şeyi yönetebilirsin.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={saveSettings}
            disabled={saving}
            className="rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
            type="button"
          >
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </button>
          <button
            onClick={formatJson}
            disabled={saving}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-60"
            type="button"
          >
            JSON Formatla
          </button>
          <button
            onClick={resetDefaults}
            disabled={saving}
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 disabled:opacity-60"
            type="button"
          >
            Varsayılana Dön
          </button>
          <a
            href="/abonelik"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700"
          >
            Sayfayı Aç
          </a>
        </div>

        <textarea
          value={rawJson}
          onChange={(event) => setRawJson(event.target.value)}
          className="mt-4 h-[560px] w-full rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-slate-100"
          spellCheck={false}
        />

        {status ? <p className="mt-3 text-sm font-medium text-slate-600">{status}</p> : null}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-base font-black">Canlı Özet</h3>
        {!parsedPreview ? (
          <p className="mt-2 text-sm text-red-600">JSON parse edilemedi. Önizleme gösterilemiyor.</p>
        ) : (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-bold uppercase text-slate-500">Hero Başlık</p>
              <p className="mt-1 font-semibold text-slate-900">{parsedPreview.heroTitle}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-bold uppercase text-slate-500">Plan Sayısı</p>
              <p className="mt-1 font-semibold text-slate-900">{parsedPreview.plans.length}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-bold uppercase text-slate-500">SSS Sayısı</p>
              <p className="mt-1 font-semibold text-slate-900">{parsedPreview.faqs.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
