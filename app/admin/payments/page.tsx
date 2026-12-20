import { AdminShell } from "@/components/admin/AdminShell";
import { PaymentsManager } from "@/components/admin/PaymentsManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const [{ data: payments }, { data: reservations }] = await Promise.all([
    supabase
      .from("payments")
      .select("*, reservations(id, reference, total_amount_ngn, guests(full_name))")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("reservations")
      .select("id, reference, total_amount_ngn, payment_status, guests(full_name)")
      .in("status", ["pending", "confirmed", "checked_in"])
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  return (
    <AdminShell staff={staff}>
      <PaymentsManager
        staffId={staff.id}
        initialPayments={payments ?? []}
        reservations={reservations ?? []}
      />
    </AdminShell>
  );
}
