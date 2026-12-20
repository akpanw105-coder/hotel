import { AdminShell } from "@/components/admin/AdminShell";
import { RoomsManager } from "@/components/admin/RoomsManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminRoomsPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const [{ data: rooms }, { data: categories }, { data: maintenance }] =
    await Promise.all([
      supabase
        .from("rooms")
        .select("*, room_categories(id, name, rate_ngn)")
        .eq("active", true)
        .order("room_number", { ascending: true }),
      supabase
        .from("room_categories")
        .select("id, name, rate_ngn")
        .eq("active", true)
        .order("rate_ngn", { ascending: true }),
      supabase
        .from("room_maintenance")
        .select("*, rooms(room_number)")
        .order("start_date", { ascending: false })
        .limit(20),
    ]);

  return (
    <AdminShell staff={staff}>
      <RoomsManager
        initialRooms={rooms ?? []}
        categories={categories ?? []}
        initialMaintenance={maintenance ?? []}
      />
    </AdminShell>
  );
}
