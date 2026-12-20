import { AdminShell } from "@/components/admin/AdminShell";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminCalendarPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const [{ data: rooms }, { data: reservations }] = await Promise.all([
    supabase
      .from("rooms")
      .select("id, room_number, status, room_categories(name)")
      .eq("active", true)
      .order("room_number", { ascending: true }),
    supabase
      .from("reservations")
      .select("id, reference, room_id, check_in, check_out, status, guests(full_name)")
      .in("status", ["confirmed", "checked_in", "pending"])
      .order("check_in", { ascending: true })
      .limit(100),
  ]);

  const today = new Date().toISOString().slice(0, 10);

  return (
    <AdminShell staff={staff}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-3xl text-espresso">
            Availability &amp; Calendar
          </h1>
          <p className="text-sm text-taupe mt-1">
            Room occupancy and upcoming stays as of {today}.
          </p>
        </div>

        <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
              <tr>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Current Status</th>
                <th className="px-4 py-3">Scheduled Reservations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/10">
              {(rooms ?? []).length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-taupe">
                    No rooms configured yet.
                  </td>
                </tr>
              ) : (
                (rooms ?? []).map((room: any) => {
                  const roomRes = (reservations ?? []).filter(
                    (r: any) => r.room_id === room.id
                  );
                  return (
                    <tr key={room.id}>
                      <td className="px-4 py-3 font-medium">
                        Room {room.room_number}
                      </td>
                      <td className="px-4 py-3">
                        {room.room_categories?.name}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso">
                          {room.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {roomRes.length === 0 ? (
                          <span className="text-xs text-taupe">
                            No upcoming bookings
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {roomRes.map((r: any) => (
                              <span
                                key={r.id}
                                className="text-xs px-2 py-1 rounded border border-espresso/15 bg-warm-white"
                              >
                                {r.check_in} → {r.check_out} ·{" "}
                                {r.guests?.full_name} ({r.status})
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
