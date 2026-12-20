import Link from "next/link";
import { FAQS } from "@/lib/data";

export default function FaqPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16">
      <div className="mb-10">
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Guest Information
        </span>
        <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="bg-soft-white border border-espresso/15 rounded-md p-6"
          >
            <h2 className="font-display text-2xl text-espresso">{item.q}</h2>
            <p className="text-sm text-espresso/80 mt-2 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-espresso/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-taupe">
          Need further assistance with your Calabar stay?
        </p>
        <Link
          href="/contact"
          className="px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded self-start sm:self-auto"
        >
          Contact Front Desk
        </Link>
      </div>
    </main>
  );
}
