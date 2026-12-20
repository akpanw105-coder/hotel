"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatNgn } from "@/lib/data";

export function SettingsManager({
  initialSettings,
  initialCategories,
  initialStaff,
}: {
  initialSettings: any;
  initialCategories: any[];
  initialStaff: any[];
}) {
  const router = useRouter();
  const [settings, setSettings] = useState(initialSettings ?? {});
  const [categories, setCategories] = useState(initialCategories);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("hotel_settings")
        .update({
          hotel_name: settings.hotel_name,
          phone: settings.phone,
          whatsapp_number: settings.whatsapp_number,
          email: settings.email,
          tax_rate_percent: Number(settings.tax_rate_percent ?? 0),
          updated_at: new Date().toISOString(),
        })
        .eq("id", 1);
      if (!error) {
        setSavedMsg("Hotel settings saved.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleRateUpdate(id: string, rateNgn: number) {
    const supabase = createClient();
    const { error } = await supabase
      .from("room_categories")
      .update({ rate_ngn: rateNgn, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!error) {
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, rate_ngn: rateNgn } : c))
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-espresso">
          Hotel Settings &amp; Staff
        </h1>
        <p className="text-sm text-taupe mt-1">
          Manage hotel profile, room category rates, taxes, and authorised staff.
        </p>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="bg-white border border-espresso/15 rounded p-5 space-y-4"
      >
        <h2 className="font-display text-xl text-espresso">Hotel Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={settings.hotel_name ?? ""}
            onChange={(e) =>
              setSettings({ ...settings, hotel_name: e.target.value })
            }
            placeholder="Hotel Name"
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="text"
            value={settings.phone ?? ""}
            onChange={(e) =>
              setSettings({ ...settings, phone: e.target.value })
            }
            placeholder="Phone"
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="text"
            value={settings.whatsapp_number ?? ""}
            onChange={(e) =>
              setSettings({ ...settings, whatsapp_number: e.target.value })
            }
            placeholder="WhatsApp Digits"
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="email"
            value={settings.email ?? ""}
            onChange={(e) =>
              setSettings({ ...settings, email: e.target.value })
            }
            placeholder="Email"
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="number"
            step="0.01"
            value={settings.tax_rate_percent ?? 0}
            onChange={(e) =>
              setSettings({ ...settings, tax_rate_percent: e.target.value })
            }
            placeholder="Tax Rate (%)"
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
        </div>
        {savedMsg && <p className="text-xs text-espresso">{savedMsg}</p>}
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>

      <div className="bg-white border border-espresso/15 rounded p-5 space-y-3">
        <h2 className="font-display text-xl text-espresso">
          Room Categories &amp; Rates
        </h2>
        <div className="divide-y divide-espresso/10 text-sm">
          {categories.map((c) => (
            <div
              key={c.id}
              className="py-2.5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-taupe">
                  Current: {formatNgn(c.rate_ngn)} / night
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = prompt(`New nightly rate (NGN) for ${c.name}:`, String(c.rate_ngn));
                  if (next && Number(next) > 0) {
                    handleRateUpdate(c.id, Number(next));
                  }
                }}
                className="px-3 py-1 rounded border border-espresso/20 text-xs cursor-pointer"
              >
                Update Rate
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-espresso/15 rounded p-5 space-y-3">
        <h2 className="font-display text-xl text-espresso">
          Authorised Staff Accounts
        </h2>
        <div className="divide-y divide-espresso/10 text-sm">
          {initialStaff.length === 0 ? (
            <p className="text-taupe">No staff profiles found.</p>
          ) : (
            initialStaff.map((s) => (
              <div key={s.id} className="py-2 flex justify-between">
                <div>
                  <p className="font-medium">{s.full_name}</p>
                  <p className="text-xs text-taupe">{s.email}</p>
                </div>
                <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso self-start">
                  {s.role} · {s.active ? "Active" : "Inactive"}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
