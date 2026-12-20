"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatNgn } from "@/lib/data";

export function ReservationsManager({
  staffId,
  initialReservations,
  categories,
  rooms,
  guests,
}: {
  staffId: string;
  initialReservations: any[];
  categories: any[];
  rooms: any[];
  guests: any[];
}) {
  const router = useRouter();
  const [reservations, setReservations] = useState(initialReservations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // New reservation form state
  const [showForm, setShowForm] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [roomId, setRoomId] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCategory = categories.find((c) => c.id === categoryId);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  // Filter rooms available for the selected category and dates
  const availableRooms = useMemo(() => {
    return rooms.filter((r) => {
      if (r.category_id !== categoryId) return false;
      if (r.status === "maintenance") return false;
      if (!checkIn || !checkOut) return true;
      const hasOverlap = reservations.some(
        (res) =>
          res.room_id === r.id &&
          ["confirmed", "checked_in"].includes(res.status) &&
          res.check_in < checkOut &&
          res.check_out > checkIn
      );
      return !hasOverlap;
    });
  }, [rooms, categoryId, checkIn, checkOut, reservations]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reservations.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.reference?.toLowerCase().includes(q) ||
        r.guests?.full_name?.toLowerCase().includes(q) ||
        r.guests?.phone?.toLowerCase().includes(q) ||
        r.rooms?.room_number?.toLowerCase().includes(q)
      );
    });
  }, [reservations, search, statusFilter]);

  async function handleCreateReservation(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (nights < 1) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    if (!roomId) {
      setError("Please select an available physical room.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();

      // Find or create guest by phone
      let guestId = guests.find((g) => g.phone === guestPhone.trim())?.id;
      if (!guestId) {
        const { data: newGuest, error: gErr } = await supabase
          .from("guests")
          .insert({
            full_name: guestName.trim(),
            phone: guestPhone.trim(),
            email: guestEmail.trim() || null,
          })
          .select("id")
          .single();
        if (gErr) throw gErr;
        guestId = newGuest.id;
      }

      const rate = selectedCategory?.rate_ngn ?? 0;
      const total = rate * nights;
      const ref = `EKH-${Date.now().toString().slice(-6)}`;

      const { data: created, error: rErr } = await supabase
        .from("reservations")
        .insert({
          reference: ref,
          guest_id: guestId,
          room_id: roomId,
          category_id: categoryId,
          check_in: checkIn,
          check_out: checkOut,
          guests_count: guestsCount,
          nightly_rate_ngn: rate,
          total_amount_ngn: total,
          status: "confirmed",
          payment_status: "unpaid",
          staff_id: staffId,
        })
        .select(
          "*, guests(id, full_name, phone, email), rooms(id, room_number), room_categories(id, name, rate_ngn)"
        )
        .single();

      if (rErr) throw rErr;

      setReservations((prev) => [created, ...prev]);
      setShowForm(false);
      setGuestName("");
      setGuestPhone("");
      setGuestEmail("");
      setRoomId("");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create reservation."
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(id: string, status: string) {
    const supabase = createClient();
    const { error: err } = await supabase
      .from("reservations")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!err) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-espresso">Reservations</h1>
          <p className="text-sm text-taupe mt-1">
            Manage direct, WhatsApp-confirmed, and walk-in bookings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer"
        >
          {showForm ? "Close Form" : "New Reservation"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreateReservation}
          className="bg-white border border-espresso/15 rounded p-5 space-y-4"
        >
          <h2 className="font-display text-xl text-espresso">
            Receptionist Booking Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs text-taupe mb-1">Check-in</label>
              <input
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">Check-out</label>
              <input
                type="date"
                required
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">Guests</label>
              <input
                type="number"
                min={1}
                required
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">
                Room Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => {
                  setCategoryId(e.target.value);
                  setRoomId("");
                }}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({formatNgn(c.rate_ngn)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs text-taupe mb-1">
                Available Physical Room
              </label>
              <select
                required
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              >
                <option value="">Select room...</option>
                {availableRooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    Room {r.room_number}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">
                Guest Full Name
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">
                Guest Phone
              </label>
              <input
                type="text"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
            <div>
              <label className="block text-xs text-taupe mb-1">
                Email (optional)
              </label>
              <input
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
              />
            </div>
          </div>

          {nights > 0 && selectedCategory && (
            <div className="p-3 rounded bg-cream/60 text-sm flex flex-wrap gap-6">
              <span>Nights: {nights}</span>
              <span>Rate: {formatNgn(selectedCategory.rate_ngn)} / night</span>
              <span className="font-medium">
                Estimated Total: {formatNgn(selectedCategory.rate_ngn * nights)}
              </span>
            </div>
          )}

          {error && <p className="text-xs text-espresso">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Confirmed Reservation"}
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search reference, guest, phone, room..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 text-sm border border-espresso/20 rounded bg-white w-full sm:w-72"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-espresso/20 rounded bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="checked_in">Checked-in</option>
          <option value="checked_out">Checked-out</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
            <tr>
              <th className="px-4 py-3">Ref</th>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Dates</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso/10">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-taupe">
                  No reservations found.
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-medium">{r.reference}</td>
                  <td className="px-4 py-3">
                    <div>{r.guests?.full_name}</div>
                    <div className="text-xs text-taupe">{r.guests?.phone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>Room {r.rooms?.room_number ?? "Unassigned"}</div>
                    <div className="text-xs text-taupe">
                      {r.room_categories?.name}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {r.check_in} → {r.check_out} ({r.nights}n)
                  </td>
                  <td className="px-4 py-3">
                    <div>{formatNgn(r.total_amount_ngn)}</div>
                    <div className="text-xs text-taupe capitalize">
                      {r.payment_status}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso">
                      {r.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      {r.status === "confirmed" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(r.id, "checked_in")}
                          className="px-2 py-1 rounded bg-espresso text-warm-white cursor-pointer"
                        >
                          Check In
                        </button>
                      )}
                      {r.status === "checked_in" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(r.id, "checked_out")}
                          className="px-2 py-1 rounded bg-espresso text-warm-white cursor-pointer"
                        >
                          Check Out
                        </button>
                      )}
                      {["pending", "confirmed"].includes(r.status) && (
                        <button
                          type="button"
                          onClick={() => updateStatus(r.id, "cancelled")}
                          className="px-2 py-1 rounded border border-espresso/20 text-espresso cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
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
