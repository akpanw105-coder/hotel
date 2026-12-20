export interface ReservationRequestPayload {
  fullName: string;
  contact: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  room: string;
  notes?: string;
}

export interface AssistanceRequestPayload {
  guestName?: string;
  contact: string;
  question: string;
}

export interface WorkflowResult {
  ok: boolean;
  message: string;
  configured: boolean;
}

async function postToZapierWebhook(
  url: string | undefined,
  payload: Record<string, unknown>,
  label: string
): Promise<WorkflowResult> {
  if (!url) {
    return {
      ok: false,
      configured: false,
      message: `${label} is not yet connected to a live Zapier webhook URL. Please configure the corresponding environment variable in .env.local, or contact the front desk directly at +234 800 356 7464.`,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return {
        ok: false,
        configured: true,
        message: `${label} could not be delivered (status ${res.status}). Please contact our front desk directly.`,
      };
    }

    return {
      ok: true,
      configured: true,
      message: `${label} has been sent to our Calabar front desk.`,
    };
  } catch {
    return {
      ok: false,
      configured: true,
      message: `${label} timed out or failed to reach the automation service. Please try again or contact +234 800 356 7464.`,
    };
  }
}

export async function triggerReservationNotification(
  data: ReservationRequestPayload
): Promise<WorkflowResult> {
  const url =
    process.env.ZAPIER_RESERVATION_WEBHOOK_URL ||
    process.env.ZAPIER_WEBHOOK_URL;
  return postToZapierWebhook(
    url,
    { type: "reservation_request", ...data, submittedAt: new Date().toISOString() },
    "Reservation request notification"
  );
}

export async function triggerHumanAssistance(
  data: AssistanceRequestPayload
): Promise<WorkflowResult> {
  const url =
    process.env.ZAPIER_ASSISTANCE_WEBHOOK_URL || process.env.ZAPIER_WEBHOOK_URL;
  return postToZapierWebhook(
    url,
    { type: "human_assistance", ...data, submittedAt: new Date().toISOString() },
    "Human assistance request"
  );
}
