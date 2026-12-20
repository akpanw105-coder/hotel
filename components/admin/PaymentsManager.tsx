"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatNgn } from "@/lib/data";

export function PaymentsManager({
  staffId,
  initialPayments,
  reservations,
}: {
  staffId: string;
  initialPayments: any[];
  reservations: any[];
}) {
  const router = useRouter();
  const [payments, setPayments] = useState(initialPayments);
  const [reservationId, setReservationId] = useState(reservations[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("whatsapp_transfer");
  const [ref, setRef] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleRecordPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!reservationId || !amount) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("payments")
        .insert({
          reservation_id: reservationId,
          amount_ngn: Number(amount),
          payment_method: method,
          transaction_ref: ref.trim(),
          verification_status: "pending",
          recorded_by: staffId,
        })
        .select("*, reservations(id, reference, total_amount_ngn, guests(full_name))")
        .single();
      if (!error && data) {
        setPayments((prev) => [data, ...prev]);
        setAmount("");
        setRef("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleVerify(paymentId: string, status: "verified" | "rejected") {
    const supabase = createClient();
    const { error } = await supabase
      .from("payments")
      .update({
        verification_status: status,
        verified_by: staffId,
        verified_at: new Date().toISOString(),
      })
      .eq("id", paymentId);
    if (!error) {
      setPayments((prev) =>
        prev.map((p) =>
          p.id === paymentId ? { ...p, verification_status: status } : p
        )
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-espresso">Payment Records</h1>
        <p className="text-sm text-taupe mt-1">
          Record and verify manual WhatsApp, bank transfer, POS, and cash payments.
        </p>
      </div>

      <form
        onSubmit={handleRecordPayment}
        className="bg-white border border-espresso/15 rounded p-5 space-y-4"
      >
        <h2 className="font-display text-xl text-espresso">Record Payment</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <select
            value={reservationId}
            onChange={(e) => setReservationId(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          >
            {reservations.map((r) => (
              <option key={r.id} value={r.id}>
                {r.reference} · {r.guests?.full_name} ({formatNgn(r.total_amount_ngn)})
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            required
            placeholder="Amount (NGN)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          >
            <option value="whatsapp_transfer">WhatsApp Transfer</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="pos">POS</option>
            <option value="cash">Cash</option>
            <option value="other">Other</option>
          </select>
          <input
            type="text"
            placeholder="Transaction Reference"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            className="px-3 py-2 text-sm border border-espresso/20 rounded bg-warm-white"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-espresso text-warm-white text-sm cursor-pointer disabled:opacity-60"
        >
          {saving ? "Recording..." : "Record Payment"}
        </button>
      </form>

      <div className="bg-white border border-espresso/15 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/60 text-xs uppercase text-taupe border-b border-espresso/10">
            <tr>
              <th className="px-4 py-3">Reservation</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso/10">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-taupe">
                  No payment records yet.
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.reservations?.reference}</div>
                    <div className="text-xs text-taupe">
                      {p.reservations?.guests?.full_name}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {formatNgn(p.amount_ngn)}
                  </td>
                  <td className="px-4 py-3 capitalize">
                    {p.payment_method.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3 text-xs text-taupe">
                    {p.transaction_ref || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs capitalize px-2 py-0.5 rounded bg-cream text-espresso">
                      {p.verification_status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {p.verification_status === "pending" && (
                      <div className="flex gap-1.5 text-xs">
                        <button
                          type="button"
                          onClick={() => handleVerify(p.id, "verified")}
                          className="px-2 py-1 rounded bg-espresso text-warm-white cursor-pointer"
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerify(p.id, "rejected")}
                          className="px-2 py-1 rounded border border-espresso/20 text-espresso cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    )}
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
