"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatNgn } from "@/lib/data";

export function EnquiriesManager({
  initialEnquiries,
}: {
  initialEnquiries: any[];
}) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState(initialEnquiries);

  async function updateStatus(id: string, status: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("enquiries")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-espresso">
          Guest Enquiries &amp; Chatbot Requests
        </h1>
        <p className="text-sm text-taupe mt-1">
          Review reservation enquiries submitted through the website chatbot.
        </p>
      </div>

      <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
            <tr>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Room Requested</th>
              <th className="px-4 py-3">Dates &amp; Guests</th>
              <th className="px-4 py-3">Est. Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso/10">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-taupe">
                  No enquiries recorded yet.
                </td>
              </tr>
            ) : (
              enquiries.map((e) => (
                <tr key={e.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{e.guest_name}</div>
                    <div className="text-xs text-taupe">
                      {e.phone} {e.email ? `· ${e.email}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">{e.room_category || "—"}</td>
                  <td className="px-4 py-3 text-xs">
                    {e.check_in && e.check_out
                      ? `${e.check_in} → ${e.check_out}`
                      : "—"}{" "}
                    {e.guests_count ? `(${e.guests_count} guests)` : ""}
                  </td>
                  <td className="px-4 py-3">
                    {e.estimated_total_ngn
                      ? formatNgn(e.estimated_total_ngn)
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={e.status}
                      onChange={(ev) => updateStatus(e.id, ev.target.value)}
                      className="px-2 py-1 text-xs border border-espresso/20 rounded bg-warm-white"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="awaiting_guest">Awaiting Guest</option>
                      <option value="converted">Converted to Reservation</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
