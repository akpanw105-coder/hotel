import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { staff } = await requireStaffSession("admin");
  const supabase = await createClient();

  const [{ data: settings }, { data: categories }, { data: staffList }] =
    await Promise.all([
      supabase.from("hotel_settings").select("*").eq("id", 1).single(),
      supabase
        .from("room_categories")
        .select("*")
        .order("rate_ngn", { ascending: true }),
      supabase
        .from("staff_profiles")
        .select("*")
        .order("created_at", { ascending: true }),
    ]);

  return (
    <AdminShell staff={staff}>
      <SettingsManager
        initialSettings={settings}
        initialCategories={categories ?? []}
        initialStaff={staffList ?? []}
      />
    </AdminShell>
  );
}
