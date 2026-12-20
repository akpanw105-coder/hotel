"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BedDouble,
  CalendarDays,
  CreditCard,
  FileBarChart,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Settings,
  Users,
  ClipboardList,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { StaffProfile } from "@/lib/supabase/auth";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/reservations", label: "Reservations", icon: ClipboardList },
  { href: "/admin/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/admin/rooms", label: "Rooms", icon: BedDouble },
  { href: "/admin/guests", label: "Guests", icon: Users },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
  { href: "/admin/reports", label: "Reports", icon: FileBarChart },
  { href: "/admin/settings", label: "Settings", icon: Settings, adminOnly: true },
];

export function AdminShell({
  staff,
  children,
}: {
  staff: StaffProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-warm-white text-espresso flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-espresso text-warm-white flex flex-col shrink-0">
        <div className="px-6 py-5 border-b border-warm-white/10">
          <p className="font-display text-xl tracking-wide">Ekorinim House</p>
          <p className="text-xs text-cream/70 mt-0.5">Hotel Management</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.filter((item) => !item.adminOnly || staff.role === "admin").map(
            (item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                    active
                      ? "bg-warm-white text-espresso font-medium"
                      : "text-cream/85 hover:bg-warm-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            }
          )}
        </nav>

        <div className="p-4 border-t border-warm-white/10 space-y-3">
          <div>
            <p className="text-sm font-medium truncate">{staff.full_name}</p>
            <p className="text-xs text-cream/70 capitalize">{staff.role}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded border border-warm-white/20 text-xs text-cream hover:bg-warm-white/10 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-6 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
