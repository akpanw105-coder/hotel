"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-[11px] uppercase tracking-[0.2em] text-taupe">
          Front Desk &amp; Inquiries
        </span>
        <h1 className="font-display text-4xl lg:text-[42px] text-espresso mt-1">
          Contact Ekorinim House
        </h1>
        <p className="text-base text-espresso/80 mt-2">
          Our 24-hour front desk in Calabar is available for reservations,
          airport transfers, and private dining inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6 bg-soft-white border border-espresso/15 rounded-md p-6 lg:p-8">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-taupe shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl text-espresso">Address</h2>
              <p className="text-sm text-taupe mt-1">
                14 Ekorinim Close, Calabar, Cross River State, Nigeria
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-4 border-t border-espresso/10">
            <Phone className="w-5 h-5 text-taupe shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl text-espresso">
                Phone &amp; WhatsApp
              </h2>
              <p className="text-sm text-taupe mt-1">+234 800 356 7464</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-4 border-t border-espresso/10">
            <Mail className="w-5 h-5 text-taupe shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl text-espresso">Email</h2>
              <p className="text-sm text-taupe mt-1">stay@ekorinimhouse.com</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-soft-white border border-espresso/15 rounded-md p-6 lg:p-8">
          {sent ? (
            <div className="py-8 text-center space-y-3">
              <h2 className="font-display text-2xl text-espresso">
                Message Received
              </h2>
              <p className="text-sm text-taupe">
                Thank you for writing to Ekorinim House. Our front desk will
                respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 border border-espresso/25 text-xs uppercase tracking-wider rounded cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-display text-2xl text-espresso pb-2 border-b border-espresso/10">
                Send an Inquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="c-msg"
                  className="block text-[11px] uppercase tracking-wider text-taupe font-medium mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  className="w-full px-3.5 py-2.5 bg-warm-white border border-espresso/20 rounded text-sm text-espresso"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
