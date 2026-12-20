import { ROOMS, formatNgn } from "./data";
import { HOTEL_PROFILE } from "./hotel-knowledge";

export interface ReservationSummaryData {
  fullName: string;
  phone: string;
  email?: string;
  room: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  rateNgn: number;
  estimatedTotalNgn: number;
  whatsappUrl: string;
}

const SUMMARY_REGEX = /\[\[RESERVATION_SUMMARY:([\s\S]*?)\]\]/;

function getWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppUrl(summary: Omit<ReservationSummaryData, "whatsappUrl">): string {
  const digits = getWhatsAppDigits(HOTEL_PROFILE.phone);
  const lines = [
    `Hello Ekorinim House Reception, I would like to request a reservation:`,
    ``,
    `Guest Name: ${summary.fullName}`,
    `Phone: ${summary.phone}`,
    ...(summary.email ? [`Email: ${summary.email}`] : []),
    `Room Category: ${summary.room}`,
    `Check-in: ${summary.checkIn}`,
    `Check-out: ${summary.checkOut}`,
    `Nights: ${summary.nights}`,
    `Guests: ${summary.guests}`,
    `Rate: ${formatNgn(summary.rateNgn)} / night`,
    `Estimated Total: ${formatNgn(summary.estimatedTotalNgn)}`,
    ``,
    `Please confirm availability and share payment instructions. Thank you.`,
  ];
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function extractReservationSummary(rawText: string): {
  cleanReply: string;
  reservationSummary?: ReservationSummaryData;
} {
  const match = rawText.match(SUMMARY_REGEX);
  if (!match) {
    return { cleanReply: rawText.trim() };
  }

  const cleanReply = rawText.replace(SUMMARY_REGEX, "").trim();

  try {
    const parsed = JSON.parse(match[1]);
    const fullName = typeof parsed.fullName === "string" ? parsed.fullName.trim() : "";
    const phone = typeof parsed.phone === "string" ? parsed.phone.trim() : "";
    const email = typeof parsed.email === "string" ? parsed.email.trim() : undefined;
    const roomInput = typeof parsed.room === "string" ? parsed.room.trim().toLowerCase() : "";
    const checkIn = typeof parsed.checkIn === "string" ? parsed.checkIn.trim() : "";
    const checkOut = typeof parsed.checkOut === "string" ? parsed.checkOut.trim() : "";
    const guests = Number(parsed.guests);

    if (!fullName || !phone || !roomInput || !checkIn || !checkOut || !Number.isFinite(guests) || guests < 1) {
      return { cleanReply };
    }

    const matchedRoom = ROOMS.find(
      (r) =>
        r.name.toLowerCase() === roomInput ||
        r.slug.toLowerCase() === roomInput ||
        roomInput.includes(r.name.toLowerCase())
    );
    if (!matchedRoom) {
      return { cleanReply };
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { cleanReply };
    }

    const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (nights < 1) {
      return { cleanReply };
    }

    const estimatedTotalNgn = matchedRoom.rateNgn * nights;
    const baseSummary = {
      fullName,
      phone,
      ...(email ? { email } : {}),
      room: matchedRoom.name,
      checkIn,
      checkOut,
      nights,
      guests: Math.floor(guests),
      rateNgn: matchedRoom.rateNgn,
      estimatedTotalNgn,
    };

    return {
      cleanReply,
      reservationSummary: {
        ...baseSummary,
        whatsappUrl: buildWhatsAppUrl(baseSummary),
      },
    };
  } catch {
    return { cleanReply };
  }
}
