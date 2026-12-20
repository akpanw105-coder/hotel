import { AdminShell } from "@/components/admin/AdminShell";
import { GuestsManager } from "@/components/admin/GuestsManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminGuestsPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const { data: guests } = await supabase
    .from("guests")
    .select("*, reservations(id, reference, check_in, check_out, status)")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <AdminShell staff={staff}>
      <GuestsManager initialGuests={guests ?? []} />
    </AdminShell>
  );
}
