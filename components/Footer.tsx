import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-espresso text-warm-white pt-14 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-warm-white/15">
        <div className="md:col-span-2">
          <span className="font-display text-2xl text-warm-white">
            Ekorinim House
          </span>
          <p className="text-sm text-cream/80 mt-3 max-w-sm leading-relaxed">
            14 Ekorinim Close, Calabar, Cross River State, Nigeria. A quiet
            sanctuary for business travellers, couples, and international guests.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-wider text-cream/70 mb-3 font-sans">
            Explore
          </h4>
          <ul className="space-y-2 text-sm text-cream/90">
            <li>
              <Link href="/rooms" className="hover:text-warm-white">
                Rooms &amp; Suites
              </Link>
            </li>
            <li>
              <Link href="/booking" className="hover:text-warm-white">
                Check Availability
              </Link>
            </li>
            <li>
              <Link href="/dining" className="hover:text-warm-white">
                Dining
              </Link>
            </li>
            <li>
              <Link href="/experiences" className="hover:text-warm-white">
                Experiences
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-warm-white">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-wider text-cream/70 mb-3 font-sans">
            Reservations
          </h4>
          <ul className="space-y-2 text-sm text-cream/90">
            <li>+234 800 356 7464</li>
            <li>stay@ekorinimhouse.com</li>
            <li>
              <Link href="/contact" className="hover:text-warm-white underline underline-offset-4">
                Location &amp; Front Desk
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/60">
        <span>&copy; 2026 Ekorinim House, Calabar. All rights reserved.</span>
        <span>Direct Naira (₦) Reservations</span>
      </div>
    </footer>
  );
}
