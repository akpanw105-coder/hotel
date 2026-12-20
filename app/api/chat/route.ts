import { NextResponse } from "next/server";
import { generateReceptionistReply, type ChatTurn } from "@/lib/ai-receptionist";
import { createAdminClient } from "@/lib/supabase/server";
import {
  triggerHumanAssistance,
  triggerReservationNotification,
} from "@/lib/zapier-workflows";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body?.action ?? "chat";

    if (action === "submit_reservation") {
      const { fullName, contact, checkIn, checkOut, guests, room, notes } =
        body?.reservation ?? {};

      if (!fullName || !contact || !checkIn || !checkOut || !guests || !room) {
        return NextResponse.json(
          { ok: false, message: "Please complete all required reservation fields." },
          { status: 400 }
        );
      }

      const result = await triggerReservationNotification({
        fullName,
        contact,
        checkIn,
        checkOut,
        guests,
        room,
        notes,
      });

      return NextResponse.json(result, { status: result.ok ? 200 : 502 });
    }

    if (action === "request_assistance") {
      const { guestName, contact, question } = body?.assistance ?? {};
      if (!contact || !question) {
        return NextResponse.json(
          { ok: false, message: "Please provide your contact details and question." },
          { status: 400 }
        );
      }

      const result = await triggerHumanAssistance({
        guestName,
        contact,
        question,
      });

      return NextResponse.json(result, { status: result.ok ? 200 : 502 });
    }

    const messages: ChatTurn[] = Array.isArray(body?.messages)
      ? body.messages
          .filter(
            (m: unknown): m is ChatTurn =>
              typeof m === "object" &&
              m !== null &&
              ((m as ChatTurn).role === "user" ||
                (m as ChatTurn).role === "assistant") &&
              typeof (m as ChatTurn).content === "string"
          )
          .slice(-16)
      : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { ok: false, reply: "Please enter a message to begin." },
        { status: 400 }
      );
    }

    const aiRes = await generateReceptionistReply(messages);

    if (aiRes.ok && aiRes.reservationSummary) {
      try {
        const admin = createAdminClient();
        if (admin) {
          const s = aiRes.reservationSummary;
          await admin.from("enquiries").insert({
            guest_name: s.fullName,
            phone: s.phone,
            email: s.email ?? null,
            room_category: s.room,
            check_in: s.checkIn,
            check_out: s.checkOut,
            guests_count: s.guests,
            estimated_total_ngn: s.estimatedTotalNgn,
            source: "chatbot",
            status: "new",
          });
        }
      } catch {
        // Non-blocking: do not fail the guest's chatbot reply if DB is unavailable
      }
    }

    return NextResponse.json(aiRes);
  } catch {
    return NextResponse.json(
      { ok: false, reply: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
