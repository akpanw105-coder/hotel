import Image from "next/image";
import Link from "next/link";

export default function DiningPage() {
  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16 space-y-16">
      <div className="max-w-2xl">
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Culinary
        </span>
        <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
          The Courtyard Kitchen
        </h1>
        <p className="text-base text-espresso/80 mt-3 leading-relaxed">
          Calabar coastal flavours, wood-fired seafood, and contemporary Nigerian
          tasting menus served beneath the palms or in the privacy of your
          suite.
        </p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-soft-white border border-espresso/10 rounded-md overflow-hidden">
        <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-[420px]">
          <Image
            src="/images/homepage/image_5.png"
            alt="The Courtyard Kitchen at Ekorinim House"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-6 p-8 lg:p-12 space-y-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
            Breakfast · Lunch · Dinner
          </span>
          <h2 className="font-display text-3xl text-espresso">
            Rooted in Cross River Produce
          </h2>
          <p className="text-sm text-espresso/80 leading-relaxed">
            Every morning begins with complimentary Nigerian and continental
            breakfast. By evening, our kitchen highlights fresh Cross River
            catch, slow-braised meats, and seasonal local botanicals.
          </p>
          <div className="pt-2 text-sm text-taupe space-y-1">
            <p>Breakfast: 7:00 AM – 10:30 AM (Complimentary for direct guests)</p>
            <p>All-Day &amp; Dinner: 12:00 PM – 10:30 PM</p>
          </div>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
