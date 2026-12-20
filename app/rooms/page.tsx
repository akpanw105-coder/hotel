"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ROOMS, formatNgn } from "@/lib/data";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "room", label: "Rooms" },
  { id: "suite", label: "Suites" },
  { id: "residence", label: "Residences" },
] as const;

export default function RoomsPage() {
  const [filter, setFilter] = useState<"all" | "room" | "suite" | "residence">(
    "all"
  );

  const visibleRooms =
    filter === "all" ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-espresso/10">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
            Accommodations
          </span>
          <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
            Rooms, Suites &amp; Residences
          </h1>
          <p className="text-sm lg:text-base text-taupe mt-2 max-w-xl">
            All direct bookings include daily breakfast, high-speed fibre Wi-Fi,
            and complimentary CBQ airport transfers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-medium rounded transition-colors cursor-pointer ${
                filter === f.id
                  ? "bg-espresso text-warm-white"
                  : "border border-espresso/20 text-espresso hover:bg-cream/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
        {visibleRooms.map((room) => (
          <article
            key={room.slug}
            className="bg-soft-white border border-espresso/10 rounded-md overflow-hidden flex flex-col"
          >
            <Link
              href={`/rooms/${room.slug}`}
              className="relative block aspect-[4/3] overflow-hidden"
            >
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                className="object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl text-espresso">
                  {room.name}
                </h2>
                <span className="text-base font-medium text-espresso tabular-nums">
                  {formatNgn(room.rateNgn)}
                  <span className="text-xs text-taupe font-normal">
                    {" "}
                    / night
                  </span>
                </span>
              </div>
              <p className="text-xs text-taupe mt-1">
                {room.sizeSqm} m² · {room.bed} · Max {room.maxGuests} Guests
              </p>
              <p className="text-sm text-espresso/80 mt-3 flex-1 leading-relaxed">
                {room.shortDesc}
              </p>
              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-espresso/10">
                <Link
                  href={`/rooms/${room.slug}`}
                  className="text-center py-2.5 border border-espresso/25 text-espresso text-xs uppercase tracking-wider font-medium rounded hover:bg-cream/50 transition-colors"
                >
                  Details
                </Link>
                <Link
                  href={`/booking?room=${room.slug}`}
                  className="text-center py-2.5 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
