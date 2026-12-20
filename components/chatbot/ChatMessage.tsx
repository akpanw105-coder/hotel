import { formatNgn } from "@/lib/data";
import type { ReservationSummaryData } from "@/lib/reservation-summary";

export interface MessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  reservationSummary?: ReservationSummaryData;
}

export function ChatMessage({
  message,
  onCorrectDetails,
}: {
  message: MessageItem;
  onCorrectDetails?: () => void;
}) {
  const isUser = message.role === "user";
  const summary = message.reservationSummary;

  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} gap-2`}>
      <div
        className={`max-w-[85%] rounded-md px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
          isUser
            ? "bg-espresso text-warm-white"
            : "bg-cream/70 text-espresso border border-espresso/10"
        }`}
      >
        {message.content}
      </div>

      {summary && (
        <div className="max-w-[90%] w-full rounded-md border border-espresso/20 bg-cream/80 p-3.5 text-xs text-espresso space-y-2">
          <p className="font-display text-sm font-medium text-espresso">
            Reservation Summary
          </p>
          <div className="space-y-1 text-[12px]">
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Room:</span>
              <span className="font-medium text-right">{summary.room}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Check-in:</span>
              <span>{summary.checkIn}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Check-out:</span>
              <span>{summary.checkOut}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Nights:</span>
              <span>{summary.nights}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Guests:</span>
              <span>{summary.guests}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-taupe">Rate:</span>
              <span>{formatNgn(summary.rateNgn)} / night</span>
            </div>
            <div className="flex justify-between gap-2 pt-1 border-t border-espresso/10 font-medium">
              <span>Estimated Total:</span>
              <span>{formatNgn(summary.estimatedTotalNgn)}</span>
            </div>
          </div>
          <p className="text-[11px] text-taupe">
            Subject to availability &amp; receptionist confirmation.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={summary.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3 py-1.5 rounded bg-espresso text-warm-white text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Continue to WhatsApp
            </a>
            {onCorrectDetails && (
              <button
                type="button"
                onClick={onCorrectDetails}
                className="inline-flex items-center justify-center px-3 py-1.5 rounded border border-espresso/25 text-espresso text-xs hover:bg-espresso/5 cursor-pointer"
              >
                Correct details
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
