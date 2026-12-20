"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatNgn } from "@/lib/data";

export function RoomsManager({
  initialRooms,
  categories,
  initialMaintenance,
}: {
  initialRooms: any[];
  categories: any[];
  initialMaintenance: any[];
}) {
  const router = useRouter();
  const [rooms, setRooms] = useState(initialRooms);
  const [roomNumber, setRoomNumber] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [floor, setFloor] = useState("Ground Floor");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAddRoom(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error: err } = await supabase
        .from("rooms")
        .insert({
          room_number: roomNumber.trim(),
          category_id: categoryId,
          floor: floor.trim(),
          notes: notes.trim(),
          status: "available",
        })
        .select("*, room_categories(id, name, rate_ngn)")
        .single();
      if (err) throw err;
      setRooms((prev) => [...prev, data]);
      setRoomNumber("");
      setNotes("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add room.");
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(roomId: string, status: string) {
    const supabase = createClient();
    const { error: err } = await supabase
      .from("rooms")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", roomId);
    if (!err) {
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, status } : r))
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-espresso">Room Management</h1>
        <p className="text-sm text-taupe mt-1">
          Manage physical rooms, categories, statuses, and maintenance.
        </p>
      </div>

      <form
        onSubmit={handleAddRoom}
        className="bg-white border border-espresso/15 rounded p-5 space-y-4"
      >
        <h2 className="font-display text-xl text-espresso">Add Physical Room</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            placeholder="Room Number (e.g. 101)"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({formatNgn(c.rate_ngn)})
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Floor / Wing"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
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
        {error && <p className="text-xs text-espresso">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer disabled:opacity-60"
        >
          {saving ? "Saving..." : "Add Room"}
        </button>
      </form>

      <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
            <tr>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Floor</th>
              <th className="px-4 py-3">Nightly Rate</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso/10">
            {rooms.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-taupe">
                  No physical rooms registered yet.
                </td>
              </tr>
            ) : (
              rooms.map((room) => (
                <tr key={room.id}>
                  <td className="px-4 py-3 font-medium">{room.room_number}</td>
                  <td className="px-4 py-3">{room.room_categories?.name}</td>
                  <td className="px-4 py-3 text-taupe">{room.floor}</td>
                  <td className="px-4 py-3">
                    {formatNgn(
                      room.nightly_rate_ngn ??
                        room.room_categories?.rate_ngn ??
                        0
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={room.status}
                      onChange={(e) =>
                        handleStatusChange(room.id, e.target.value)
                      }
                      className="px-2 py-1 text-xs border border-espresso/20 rounded bg-warm-white capitalize"
                    >
                      <option value="available">Available</option>
                      <option value="occupied">Occupied</option>
                      <option value="reserved">Reserved</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-taupe">
                    {room.notes || "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {initialMaintenance.length > 0 && (
        <div className="bg-white border border-espresso/15 rounded p-5">
          <h2 className="font-display text-xl text-espresso mb-3">
            Scheduled Maintenance
          </h2>
          <div className="divide-y divide-espresso/10 text-sm">
            {initialMaintenance.map((m) => (
              <div key={m.id} className="py-2 flex justify-between">
                <span>
                  Room {m.rooms?.room_number}: {m.reason}
                </span>
                <span className="text-xs text-taupe">
                  {m.start_date} → {m.end_date} ({m.status})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
