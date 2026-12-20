import Image from "next/image";
import Link from "next/link";

export default function ExperiencesPage() {
  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16 space-y-14">
      <div className="max-w-2xl">
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Facilities &amp; Stays
        </span>
        <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
          Courtyard, Pool &amp; Transfers
        </h1>
        <p className="text-base text-espresso/80 mt-3 leading-relaxed">
          Thoughtfully paced spaces for rest, quiet work, and seamless arrival
          in Calabar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <article className="bg-soft-white border border-espresso/10 rounded-md overflow-hidden">
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/homepage/image_6.png"
              alt="Heated lap pool and courtyard"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 lg:p-8 space-y-3">
            <span className="text-[11px] uppercase tracking-wider text-taupe">
              Wellness
            </span>
            <h2 className="font-display text-2xl text-espresso">
              Pool &amp; Shaded Courtyard
            </h2>
            <p className="text-sm text-espresso/80 leading-relaxed">
              Open daily from 6:30 AM to 9:00 PM for resident guests, with
              shaded cabanas, poolside refreshments, and in-room massage
              appointments on request.
            </p>
          </div>
        </article>

        <article className="bg-soft-white border border-espresso/10 rounded-md overflow-hidden">
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/homepage/image_8.png"
              alt="Private airport transfers and concierge desk"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 lg:p-8 space-y-3">
            <span className="text-[11px] uppercase tracking-wider text-taupe">
              Arrivals
            </span>
            <h2 className="font-display text-2xl text-espresso">
              CBQ Airport Chauffeur
            </h2>
            <p className="text-sm text-espresso/80 leading-relaxed">
              Complimentary private transfers from Margaret Ekpo International
              Airport (CBQ) for all direct reservations, coordinated by our
              24-hour front desk.
            </p>
            <div className="pt-2">
              <Link
                href="/booking"
                className="inline-block px-5 py-2.5 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
              >
                Book With Transfer
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
