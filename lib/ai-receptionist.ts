import { buildHotelSystemPrompt } from "./hotel-knowledge";
import {
  extractReservationSummary,
  type ReservationSummaryData,
} from "./reservation-summary";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AiResponse {
  ok: boolean;
  reply: string;
  provider?: string;
  reservationSummary?: ReservationSummaryData;
}

export async function generateReceptionistReply(
  history: ChatTurn[]
): Promise<AiResponse> {
  const systemPrompt = buildHotelSystemPrompt();
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      const contents = history.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 500 },
          }),
          signal: AbortSignal.timeout(45000),
        }
      );

      if (!res.ok) {
        return {
          ok: false,
          reply:
            "I am having trouble connecting to our AI service right now. Please try again or reach our front desk at +234 800 356 7464.",
        };
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
      if (!text) {
        return {
          ok: false,
          reply:
            "I could not generate a response. Please contact our front desk at +234 800 356 7464.",
        };
      }

      const { cleanReply, reservationSummary } = extractReservationSummary(text);
      return { ok: true, reply: cleanReply, provider: "gemini", reservationSummary };
    } catch {
      return {
        ok: false,
        reply:
          "The connection timed out. Please try again or call +234 800 356 7464.",
      };
    }
  }

  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.3,
          messages: [
            { role: "system", content: systemPrompt },
            ...history.map((m) => ({ role: m.role, content: m.content })),
          ],
        }),
        signal: AbortSignal.timeout(12000),
      });

      if (!res.ok) {
        return {
          ok: false,
          reply:
            "I am having trouble connecting to our AI service right now. Please try again or reach our front desk at +234 800 356 7464.",
        };
      }

      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim() || "";
      if (!text) {
        return {
          ok: false,
          reply:
            "I could not generate a response. Please contact our front desk at +234 800 356 7464.",
        };
      }

      const { cleanReply, reservationSummary } = extractReservationSummary(text);
      return { ok: true, reply: cleanReply, provider: "openai", reservationSummary };
    } catch {
      return {
        ok: false,
        reply:
          "The connection timed out. Please try again or call +234 800 356 7464.",
      };
    }
  }

  return {
    ok: false,
    reply:
      "The AI Virtual Receptionist is not yet configured with an API key (GEMINI_API_KEY or OPENAI_API_KEY in .env.local). In the meantime, our front desk is available 24/7 at +234 800 356 7464 or stay@ekorinimhouse.com.",
  };
}
