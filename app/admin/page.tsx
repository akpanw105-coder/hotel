import { AdminShell } from "@/components/admin/AdminShell";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { formatNgn } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const [
    { data: rooms },
    { data: arrivals },
    { data: departures },
    { data: currentGuests },
    { data: upcoming },
    { data: recentActivity },
  ] = await Promise.all([
    supabase.from("rooms").select("id, status").eq("active", true),
    supabase
      .from("reservations")
      .select("id, reference, check_in, status, guests(full_name, phone), rooms(room_number)")
      .eq("check_in", today)
      .in("status", ["confirmed", "pending"])
      .order("created_at", { ascending: false }),
    supabase
      .from("reservations")
      .select("id, reference, check_out, status, guests(full_name, phone), rooms(room_number)")
      .eq("check_out", today)
      .eq("status", "checked_in")
      .order("created_at", { ascending: false }),
    supabase
      .from("reservations")
      .select("id, reference, check_in, check_out, guests(full_name), rooms(room_number)")
      .eq("status", "checked_in")
      .order("check_out", { ascending: true }),
    supabase
      .from("reservations")
      .select("id, reference, check_in, check_out, total_amount_ngn, status, guests(full_name), room_categories(name)")
      .gt("check_in", today)
      .in("status", ["confirmed", "pending"])
      .order("check_in", { ascending: true })
      .limit(8),
    supabase
      .from("activity_logs")
      .select("id, action, entity_type, created_at")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const roomList = rooms ?? [];
  const totalRooms = roomList.length;
  const availableRooms = roomList.filter((r) => r.status === "available").length;
  const occupiedRooms = roomList.filter((r) => r.status === "occupied").length;
  const reservedRooms = roomList.filter((r) => r.status === "reserved").length;
  const maintenanceRooms = roomList.filter((r) => r.status === "maintenance").length;

  const stats = [
    { label: "Total Rooms", value: totalRooms },
    { label: "Available", value: availableRooms },
    { label: "Occupied", value: occupiedRooms },
    { label: "Reserved", value: reservedRooms },
    { label: "Maintenance", value: maintenanceRooms },
    { label: "Today's Arrivals", value: arrivals?.length ?? 0 },
    { label: "Today's Departures", value: departures?.length ?? 0 },
    { label: "Current Guests", value: currentGuests?.length ?? 0 },
  ];

  return (
    <AdminShell staff={staff}>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl text-espresso">
            Operations Overview
          </h1>
          <p className="text-sm text-taupe mt-1">
            Live hotel status for {today}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white border border-espresso/15 rounded p-4"
            >
              <p className="text-xs text-taupe">{s.label}</p>
              <p className="font-display text-2xl text-espresso mt-1">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-espresso/15 rounded p-5">
            <h2 className="font-display text-xl text-espresso mb-3">
              Today&apos;s Arrivals
            </h2>
            {!arrivals || arrivals.length === 0 ? (
              <p className="text-sm text-taupe">No arrivals scheduled today.</p>
            ) : (
              <div className="divide-y divide-espresso/10 text-sm">
                {arrivals.map((a: any) => (
                  <div key={a.id} className="py-2.5 flex justify-between gap-2">
                    <div>
                      <p className="font-medium text-espresso">
                        {a.guests?.full_name ?? "Guest"}
                      </p>
                      <p className="text-xs text-taupe">
                        Ref: {a.reference} · Room {a.rooms?.room_number ?? "Unassigned"}
                      </p>
                    </div>
                    <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso self-start">
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-espresso/15 rounded p-5">
            <h2 className="font-display text-xl text-espresso mb-3">
              Today&apos;s Departures
            </h2>
            {!departures || departures.length === 0 ? (
              <p className="text-sm text-taupe">No departures scheduled today.</p>
            ) : (
              <div className="divide-y divide-espresso/10 text-sm">
                {departures.map((d: any) => (
                  <div key={d.id} className="py-2.5 flex justify-between gap-2">
                    <div>
                      <p className="font-medium text-espresso">
                        {d.guests?.full_name ?? "Guest"}
                      </p>
                      <p className="text-xs text-taupe">
                        Ref: {d.reference} · Room {d.rooms?.room_number ?? "—"}
                      </p>
                    </div>
                    <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso self-start">
                      {d.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-espresso/15 rounded p-5">
            <h2 className="font-display text-xl text-espresso mb-3">
              Upcoming Reservations
            </h2>
            {!upcoming || upcoming.length === 0 ? (
              <p className="text-sm text-taupe">No upcoming reservations.</p>
            ) : (
              <div className="divide-y divide-espresso/10 text-sm">
                {upcoming.map((u: any) => (
                  <div key={u.id} className="py-2.5 flex justify-between gap-2">
                    <div>
                      <p className="font-medium text-espresso">
                        {u.guests?.full_name ?? "Guest"} · {u.room_categories?.name}
                      </p>
                      <p className="text-xs text-taupe">
                        {u.check_in} → {u.check_out} · {formatNgn(u.total_amount_ngn)}
                      </p>
                    </div>
                    <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso self-start">
                      {u.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white border border-espresso/15 rounded p-5">
            <h2 className="font-display text-xl text-espresso mb-3">
              Recent Activity
            </h2>
            {!recentActivity || recentActivity.length === 0 ? (
              <p className="text-sm text-taupe">No recent activity logged.</p>
            ) : (
              <div className="divide-y divide-espresso/10 text-sm">
                {recentActivity.map((log: any) => (
                  <div key={log.id} className="py-2 flex justify-between gap-2">
                    <span className="text-espresso">
                      {log.action} ({log.entity_type})
                    </span>
                    <span className="text-xs text-taupe">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
