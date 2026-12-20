import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import { requireStaffSession } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const { staff } = await requireStaffSession();
  const supabase = await createClient();

  const { data: enquiries } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <AdminShell staff={staff}>
      <EnquiriesManager initialEnquiries={enquiries ?? []} />
    </AdminShell>
  );
}
