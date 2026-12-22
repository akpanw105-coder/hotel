"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Calendar, Users } from "lucide-react";

export function AvailabilityBar() {
  const router = useRouter();
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const plus3 = new Date(today);
  plus3.setDate(today.getDate() + 3);
  const fmt = (d: Date) => d.toISOString().split("T")[0];

  const [checkin, setCheckin] = useState(fmt(tomorrow));
  const [checkout, setCheckout] = useState(fmt(plus3));
  const [guests, setGuests] = useState("2");
  const [room, setRoom] = useState("executive-suite");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams({ checkin, checkout, guests, room });
    router.push(`/booking?${qs.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-soft-white border border-espresso/12 rounded-sm p-3.5 sm:p-5 lg:p-6 grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-4 items-end"
    >
      <div>
        <label
          htmlFor="hero-checkin"
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
        >
          <Calendar className="w-3.5 h-3.5" /> Check-in
        </label>
        <input
          id="hero-checkin"
          type="date"
          required
          min={fmt(today)}
          value={checkin}
          onChange={(e) => setCheckin(e.target.value)}
          className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 bg-warm-white border border-espresso/20 rounded-sm text-xs sm:text-sm text-espresso focus:outline-none focus:border-espresso"
        />
      </div>

      <div>
        <label
          htmlFor="hero-checkout"
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
        >
          <Calendar className="w-3.5 h-3.5" /> Check-out
        </label>
        <input
          id="hero-checkout"
          type="date"
          required
          min={checkin}
          value={checkout}
          onChange={(e) => setCheckout(e.target.value)}
          className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 bg-warm-white border border-espresso/20 rounded-sm text-xs sm:text-sm text-espresso focus:outline-none focus:border-espresso"
        />
      </div>

      <div>
        <label
          htmlFor="hero-guests"
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
        >
          <Users className="w-3.5 h-3.5" /> Guests
        </label>
        <select
          id="hero-guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 bg-warm-white border border-espresso/20 rounded-sm text-xs sm:text-sm text-espresso focus:outline-none focus:border-espresso"
        >
          <option value="1">1 Adult</option>
          <option value="2">2 Adults</option>
          <option value="3">2 Adults, 1 Child</option>
          <option value="4">4 Guests</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="hero-room"
          className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
        >
          Suite Preference
        </label>
        <select
          id="hero-room"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className="w-full px-2.5 py-2 sm:px-3 sm:py-2.5 bg-warm-white border border-espresso/20 rounded-sm text-xs sm:text-sm text-espresso focus:outline-none focus:border-espresso"
        >
          <option value="executive-suite">Executive Suite — ₦125,000</option>
          <option value="standard-room">Standard Room — ₦85,000</option>
          <option value="presidential-suite">Presidential Suite — ₦185,000</option>
        </select>
      </div>

      <button
        type="submit"
        className="col-span-2 lg:col-span-1 w-full py-3 px-5 bg-espresso text-warm-white text-xs uppercase tracking-[0.14em] font-medium rounded-sm hover:bg-espresso/90 transition-colors cursor-pointer"
      >
        Check Availability
      </button>
    </form>
  );
}
