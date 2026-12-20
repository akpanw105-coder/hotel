import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ROOMS, formatNgn } from "@/lib/data";
import { Check } from "lucide-react";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) notFound();

  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-taupe mb-6">
        <Link href="/" className="hover:text-espresso">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/rooms" className="hover:text-espresso">
          Rooms &amp; Suites
        </Link>{" "}
        / <span className="text-espresso">{room.name}</span>
      </nav>

      {/* Gallery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10">
        <div className="lg:col-span-8 relative aspect-[16/10] rounded-md overflow-hidden bg-cream">
          <Image
            src={room.images[0]}
            alt={room.name}
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full rounded-md overflow-hidden bg-cream">
            <Image
              src={room.images[1]}
              alt={`${room.name} interior`}
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full rounded-md overflow-hidden bg-cream">
            <Image
              src={room.images[2]}
              alt={`${room.name} detail`}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              {room.sizeSqm} m² · {room.bed} · Max {room.maxGuests} Guests
            </span>
            <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
              {room.name}
            </h1>
            <p className="text-base text-espresso/85 mt-4 leading-relaxed">
              {room.fullDesc}
            </p>
          </div>

          <div className="pt-6 border-t border-espresso/10">
            <h2 className="font-display text-2xl text-espresso mb-4">
              Included Amenities
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-espresso/85">
              {room.amenities.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-taupe shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-espresso/10">
            <h2 className="font-display text-2xl text-espresso mb-2">
              House Policies
            </h2>
            <p className="text-sm text-taupe">
              Check-in from 2:00 PM · Check-out until 12:00 PM. Free
              cancellation or date modification up to 24 hours prior to arrival.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-soft-white border border-espresso/15 rounded-md p-6 lg:p-8">
          <div className="flex items-baseline justify-between pb-5 border-b border-espresso/10">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-taupe">
                Direct Rate
              </span>
              <div className="font-display text-3xl text-espresso tabular-nums mt-0.5">
                {formatNgn(room.rateNgn)}{" "}
                <span className="font-body text-xs text-taupe font-normal">
                  / night
                </span>
              </div>
            </div>
            <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 bg-cream text-espresso rounded">
              Breakfast Included
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <Link
              href={`/booking?room=${room.slug}`}
              className="block w-full text-center py-3.5 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
            >
              Reserve This Suite
            </Link>
            <p className="text-center text-xs text-taupe">
              No prepayment required until arrival or front-desk confirmation.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
