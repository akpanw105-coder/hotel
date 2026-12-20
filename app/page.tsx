import Image from "next/image";
import Link from "next/link";
import { AvailabilityBar } from "@/components/AvailabilityBar";
import { ROOMS, formatNgn } from "@/lib/data";
import { ArrowRight, Check } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      {/* Hero with approved reception hall interior photograph */}
      <section className="relative">
        <div className="relative h-[460px] md:h-[520px] lg:h-[560px] w-full overflow-hidden">
          <Image
            src="/images/homepage/image_8.png"
            alt="Spacious architectural reception hall of Ekorinim House, Calabar"
            fill
            priority
            className="hidden md:block object-cover object-center"
          />
          <Image
            src="/images/homepage/image_1.png"
            alt="Spacious architectural reception hall of Ekorinim House, Calabar"
            fill
            priority
            className="md:hidden object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/35 to-espresso/15" />
          <div className="relative z-10 max-w-7xl mx-auto h-full px-6 lg:px-12 flex flex-col justify-end pb-10 md:pb-16 lg:pb-24">
            <span className="hidden md:block text-[11px] uppercase tracking-[0.22em] text-cream mb-3">
              Ekorinim House · Calabar
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium text-warm-white leading-[1.12] max-w-2xl">
              Contemporary Hospitality.
            </h1>
            <p className="text-base lg:text-lg text-cream/90 max-w-xl mt-3 leading-relaxed">
              Quiet African luxury in Cross River State. Direct reservations with
              transparent Naira rates, daily breakfast, and complimentary CBQ
              airport transfers.
            </p>
            <div className="mt-6">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-6 py-3 bg-warm-white text-espresso text-xs uppercase tracking-wider font-medium rounded hover:bg-cream transition-colors"
              >
                Reserve Your Stay <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Availability Search Panel */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mt-4 md:-mt-10 lg:-mt-12 relative z-20">
          <AvailabilityBar />
        </div>
      </section>

      {/* Rooms & Suites Showcase */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              Accommodations
            </span>
            <h2 className="font-display text-3xl lg:text-[36px] text-espresso mt-1">
              Rooms &amp; Suites
            </h2>
          </div>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 text-sm text-espresso border-b border-espresso/40 pb-0.5 hover:border-espresso self-start md:self-auto"
          >
            View all accommodations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS.map((room) => (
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
                  <h3 className="font-display text-2xl text-espresso">
                    {room.name}
                  </h3>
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
      </section>

      {/* Dining & Courtyard Experiences */}
      <section className="py-16 lg:py-24 bg-cream/65 border-t border-b border-espresso/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                Life at Ekorinim House
              </span>
              <h2 className="font-display text-3xl lg:text-[36px] text-espresso mt-1">
                Dining &amp; Courtyard
              </h2>
            </div>
            <Link
              href="/experiences"
              className="inline-flex items-center gap-1.5 text-sm text-espresso border-b border-espresso/40 pb-0.5 hover:border-espresso self-start md:self-auto"
            >
              Explore experiences <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/dining"
              className="group block bg-soft-white border border-espresso/10 rounded-md overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/homepage/image_5.png"
                  alt="The Courtyard Kitchen dining room"
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] uppercase tracking-wider text-taupe">
                  Dining
                </span>
                <h3 className="font-display text-2xl text-espresso mt-1">
                  The Courtyard Kitchen
                </h3>
                <p className="text-sm text-espresso/80 mt-2 leading-relaxed">
                  Calabar coastal flavours and contemporary Nigerian tasting
                  menus served under the palms.
                </p>
              </div>
            </Link>

            <Link
              href="/experiences"
              className="group block bg-soft-white border border-espresso/10 rounded-md overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/homepage/image_6.png"
                  alt="Pool and quiet courtyard"
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] uppercase tracking-wider text-taupe">
                  Wellness &amp; Courtyard
                </span>
                <h3 className="font-display text-2xl text-espresso mt-1">
                  Pool &amp; Quiet Courtyard
                </h3>
                <p className="text-sm text-espresso/80 mt-2 leading-relaxed">
                  Heated lap pool, shaded cabanas, and private in-room wellness
                  treatments.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Secondary Receptionist / Hospitality Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-soft-white border border-espresso/10 rounded-md overflow-hidden">
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:h-[440px]">
            <Image
              src="/images/homepage/image_7.png"
              alt="Ekorinim House receptionist welcoming a guest"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 lg:p-12 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              Personal Hospitality
            </span>
            <h2 className="font-display text-3xl lg:text-[36px] text-espresso leading-tight">
              Attentive care from arrival to departure.
            </h2>
            <p className="text-sm lg:text-base text-espresso/80 leading-relaxed">
              Our 24-hour front desk coordinates every detail of your Calabar
              visit—from Margaret Ekpo International Airport pickups to private
              dining and executive meeting arrangements.
            </p>
            <ul className="space-y-2 text-sm text-espresso/85 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-taupe" /> Complimentary daily
                breakfast
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-taupe" /> Direct Naira (₦)
                billing with no hidden fees
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-taupe" /> Free date changes up to
                24 hours prior
              </li>
            </ul>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
              >
                Book Direct
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 border border-espresso/25 text-espresso text-xs uppercase tracking-wider font-medium rounded hover:bg-cream/50 transition-colors"
              >
                Contact Front Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
