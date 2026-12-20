import { redirect } from "next/navigation";
import { createClient } from "./server";

export interface StaffProfile {
  id: string;
  full_name: string;
  email: string;
  role: "admin" | "receptionist";
  active: boolean;
}

export async function getStaffSession(): Promise<{
  userId: string;
  staff: StaffProfile;
} | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) return null;

    const { data: staff } = await supabase
      .from("staff_profiles")
      .select("id, full_name, email, role, active")
      .eq("id", user.id)
      .eq("active", true)
      .single();

    if (!staff) return null;
    return { userId: user.id, staff: staff as StaffProfile };
  } catch {
    return null;
  }
}

export async function requireStaffSession(requiredRole?: "admin") {
  const session = await getStaffSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (requiredRole === "admin" && session.staff.role !== "admin") {
    redirect("/admin");
  }
  return session;
}
