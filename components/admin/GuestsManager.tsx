"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function GuestsManager({ initialGuests }: { initialGuests: any[] }) {
  const router = useRouter();
  const [guests, setGuests] = useState(initialGuests);
  const [search, setSearch] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return guests;
    return guests.filter(
      (g) =>
        g.full_name?.toLowerCase().includes(q) ||
        g.phone?.toLowerCase().includes(q) ||
        g.email?.toLowerCase().includes(q)
    );
  }, [guests, search]);

  async function handleAddGuest(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("guests")
        .insert({
          full_name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || null,
          notes: notes.trim(),
        })
        .select("*, reservations(id, reference, check_in, check_out, status)")
        .single();
      if (!error && data) {
        setGuests((prev) => [data, ...prev]);
        setFullName("");
        setPhone("");
        setEmail("");
        setNotes("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-espresso">Guest Directory</h1>
        <p className="text-sm text-taupe mt-1">
          Search, register, and view guest stay history.
        </p>
      </div>

      <form
        onSubmit={handleAddGuest}
        className="bg-white border border-espresso/15 rounded p-5 space-y-4"
      >
        <h2 className="font-display text-xl text-espresso">Register Guest</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="text"
            required
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <input
            type="text"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer disabled:opacity-60"
        >
          {saving ? "Saving..." : "Register Guest"}
        </button>
      </form>

      <input
        type="text"
        placeholder="Search guests by name, phone, or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-3 py-2 text-sm border border-espresso/20 rounded bg-white w-full sm:w-80"
      />

      <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Reservations</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso/10">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-taupe">
                  No guests found.
                </td>
              </tr>
            ) : (
              filtered.map((g) => (
                <tr key={g.id}>
                  <td className="px-4 py-3 font-medium">{g.full_name}</td>
                  <td className="px-4 py-3">{g.phone}</td>
                  <td className="px-4 py-3 text-taupe">{g.email || "—"}</td>
                  <td className="px-4 py-3 text-xs">
                    {(g.reservations ?? []).length} stay(s)
                  </td>
                  <td className="px-4 py-3 text-xs text-taupe">
                    {g.notes || "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
