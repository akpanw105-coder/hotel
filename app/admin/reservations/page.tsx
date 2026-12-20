import { AdminShell } from "@/components/admin/AdminShell";
import { ReservationsManager } from "@/components/admin/ReservationsManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminReservationsPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const [
    { data: reservations },
    { data: categories },
    { data: rooms },
    { data: guests },
  ] = await Promise.all([
    supabase
      .from("reservations")
      .select(
        "*, guests(id, full_name, phone, email), rooms(id, room_number), room_categories(id, name, rate_ngn)"
      )
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("room_categories")
      .select("id, name, rate_ngn")
      .eq("active", true)
      .order("rate_ngn", { ascending: true }),
    supabase
      .from("rooms")
      .select("id, room_number, category_id, status")
      .eq("active", true)
      .order("room_number", { ascending: true }),
    supabase
      .from("guests")
      .select("id, full_name, phone, email")
      .order("full_name", { ascending: true })
      .limit(200),
  ]);

  return (
    <AdminShell staff={staff}>
      <ReservationsManager
        staffId={staff.id}
        initialReservations={reservations ?? []}
        categories={categories ?? []}
        rooms={rooms ?? []}
        guests={guests ?? []}
      />
    </AdminShell>
  );
}
