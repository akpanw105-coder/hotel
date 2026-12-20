import { AdminShell } from "@/components/admin/AdminShell";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { formatNgn } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const [{ data: reservations }, { data: verifiedPayments }, { data: rooms }] =
    await Promise.all([
      supabase
        .from("reservations")
        .select("id, status, total_amount_ngn, payment_status"),
      supabase
        .from("payments")
        .select("amount_ngn")
        .eq("verification_status", "verified"),
      supabase.from("rooms").select("id, status").eq("active", true),
    ]);

  const resList = reservations ?? [];
  const totalReservations = resList.length;
  const cancelled = resList.filter((r) => r.status === "cancelled").length;
  const activeStays = resList.filter((r) =>
    ["confirmed", "checked_in"].includes(r.status)
  ).length;
  const verifiedRevenue = (verifiedPayments ?? []).reduce(
    (sum, p) => sum + (p.amount_ngn ?? 0),
    0
  );
  const totalBilled = resList
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (r.total_amount_ngn ?? 0), 0);
  const outstanding = Math.max(0, totalBilled - verifiedRevenue);

  const roomList = rooms ?? [];
  const occupiedCount = roomList.filter((r) => r.status === "occupied").length;
  const occupancyRate =
    roomList.length > 0
      ? Math.round((occupiedCount / roomList.length) * 100)
      : 0;

  const metrics = [
    { label: "Current Occupancy Rate", value: `${occupancyRate}%` },
    { label: "Total Reservations", value: totalReservations },
    { label: "Active / Confirmed Stays", value: activeStays },
    { label: "Cancellations", value: cancelled },
    { label: "Verified Revenue", value: formatNgn(verifiedRevenue) },
    { label: "Outstanding Balances", value: formatNgn(outstanding) },
  ];

  return (
    <AdminShell staff={staff}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-3xl text-espresso">
            Reports &amp; Hotel Overview
          </h1>
          <p className="text-sm text-taupe mt-1">
            Live metrics calculated from verified Supabase records.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="bg-white border border-espresso/15 rounded p-5"
            >
              <p className="text-xs text-taupe">{m.label}</p>
              <p className="font-display text-2xl text-espresso mt-1">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
