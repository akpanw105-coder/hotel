import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
            Our House
          </span>
          <h1 className="font-display text-4xl lg:text-[42px] text-espresso leading-tight">
            A quiet architectural sanctuary in Ekorinim, Calabar.
          </h1>
          <p className="text-base text-espresso/80 leading-relaxed">
            Ekorinim House was conceived to pair international hospitality
            restraint with contemporary Nigerian architectural warmth. Designed
            for business travellers, couples, and international guests, every
            room centres on natural light, Cross River timber, and unhurried
            service.
          </p>
          <div className="pt-2 flex gap-3">
            <Link
              href="/rooms"
              className="px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
            >
              Explore Suites
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-espresso/25 text-espresso text-xs uppercase tracking-wider font-medium rounded hover:bg-cream/50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 relative aspect-[4/3] rounded-md overflow-hidden bg-cream">
          <Image
            src="/images/homepage/image_1.png"
            alt="Ekorinim House architecture"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </main>
  );
}
