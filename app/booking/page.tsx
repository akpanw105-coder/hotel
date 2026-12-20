"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ROOMS, formatNgn } from "@/lib/data";

function BookingContent() {
  const searchParams = useSearchParams();
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const plus3 = new Date(today);
  plus3.setDate(today.getDate() + 3);
  const fmt = (d: Date) => d.toISOString().split("T")[0];

  const initialRoom =
    ROOMS.find((r) => r.slug === searchParams.get("room"))?.slug ??
    "executive-suite";

  const [checkin, setCheckin] = useState(
    searchParams.get("checkin") || fmt(tomorrow)
  );
  const [checkout, setCheckout] = useState(
    searchParams.get("checkout") || fmt(plus3)
  );
  const [roomSlug, setRoomSlug] = useState(initialRoom);
  const [guests, setGuests] = useState(searchParams.get("guests") || "2");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [airportPickup, setAirportPickup] = useState("yes");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.slug === roomSlug) ?? ROOMS[1],
    [roomSlug]
  );

  const nights = useMemo(() => {
    const d1 = new Date(checkin);
    const d2 = new Date(checkout);
    const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, Number.isFinite(diff) ? diff : 1);
  }, [checkin, checkout]);

  const subtotal = selectedRoom.rateNgn * nights;
  const tax = Math.round(subtotal * 0.075);
  const total = subtotal + tax;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <section className="max-w-2xl mx-auto bg-soft-white border border-espresso/15 rounded-md p-8 lg:p-10 text-center space-y-4">
        <span className="inline-block text-[11px] uppercase tracking-[0.18em] px-3 py-1 bg-cream text-espresso rounded">
          Reservation Request Received
        </span>
        <h2 className="font-display text-3xl text-espresso">
          Thank you, {fullName}.
        </h2>
        <p className="text-sm text-taupe leading-relaxed">
          Your request for <strong>{selectedRoom.name}</strong> ({nights} night
          {nights > 1 ? "s" : ""}, estimated total{" "}
          <strong className="text-espresso">{formatNgn(total)}</strong>) has
          been prepared for our Calabar front desk. Final confirmation will be
          sent to <strong className="text-espresso">{email}</strong> once
          verified against live room inventory.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded"
          >
            Return to Home
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 border border-espresso/25 text-espresso text-xs uppercase tracking-wider font-medium rounded cursor-pointer"
          >
            Modify Request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
        <div className="bg-soft-white border border-espresso/15 rounded-md p-6 lg:p-8 space-y-5">
          <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/10">
            1. Stay &amp; Room Selection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="checkin"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Check-in Date
              </label>
              <input
                id="checkin"
                type="date"
                required
                min={fmt(today)}
                value={checkin}
                onChange={(e) => setCheckin(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              />
            </div>
            <div>
              <label
                htmlFor="checkout"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Check-out Date
              </label>
              <input
                id="checkout"
                type="date"
                required
                min={checkin}
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="roomSelect"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Suite Category
              </label>
              <select
                id="roomSelect"
                value={roomSlug}
                onChange={(e) => setRoomSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              >
                {ROOMS.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name} — {formatNgn(r.rateNgn)} / night
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="guests"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Guests
              </label>
              <select
                id="guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">2 Adults, 1 Child</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-soft-white border border-espresso/15 rounded-md p-6 lg:p-8 space-y-5">
          <h2 className="font-display text-2xl text-espresso pb-3 border-b border-espresso/10">
            2. Guest Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                required
                placeholder="e.g. Adaora Okafor"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="adaora@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="phone"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                Phone / WhatsApp
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="+234 800 000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              />
            </div>
            <div>
              <label
                htmlFor="pickup"
                className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
              >
                CBQ Airport Pickup
              </label>
              <select
                id="pickup"
                value={airportPickup}
                onChange={(e) => setAirportPickup(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
              >
                <option value="yes">Yes — Complimentary Chauffeur</option>
                <option value="no">No — Arriving Independently</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
            >
              Special Requests (Optional)
            </label>
            <textarea
              id="notes"
              rows={2}
              placeholder="Early check-in, dietary preferences, or quiet wing..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors cursor-pointer"
          >
            Submit Reservation Request
          </button>
        </div>
      </form>

      <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-soft-white border border-espresso/15 rounded-md overflow-hidden">
        <div className="relative aspect-[16/9] bg-cream overflow-hidden">
          <Image
            src="/images/booking/image_1.png"
            alt={selectedRoom.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6 lg:p-8 space-y-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-taupe">
              Reservation Summary
            </span>
            <h3 className="font-display text-2xl text-espresso mt-0.5">
              {selectedRoom.name}
            </h3>
            <p className="text-xs text-taupe mt-1">
              {nights} Night{nights > 1 ? "s" : ""} · {guests} Guest
              {guests !== "1" ? "s" : ""}
            </p>
          </div>
          <div className="pt-4 border-t border-espresso/10 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-taupe">Room Subtotal</span>
              <span className="tabular-nums text-espresso">
                {formatNgn(subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-taupe">VAT &amp; Hospitality Tax (7.5%)</span>
              <span className="tabular-nums text-espresso">
                {formatNgn(tax)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-taupe">Breakfast &amp; CBQ Transfer</span>
              <span className="text-espresso">Complimentary</span>
            </div>
          </div>
          <div className="pt-4 border-t border-espresso/15 flex justify-between items-baseline">
            <span className="text-xs uppercase tracking-wider font-medium text-espresso">
              Estimated Total (NGN)
            </span>
            <span className="font-display text-2xl text-espresso tabular-nums">
              {formatNgn(total)}
            </span>
          </div>
        </div>
      </aside>
    </section>
  );
}

export default function BookingPage() {
  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-10 lg:py-14">
      <div className="mb-8">
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Direct Reservation
        </span>
        <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
          Complete Your Stay
        </h1>
      </div>
      <Suspense fallback={<div className="text-sm text-taupe">Loading reservation form...</div>}>
        <BookingContent />
      </Suspense>
    </main>
  );
}
