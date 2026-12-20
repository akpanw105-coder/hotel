"use client";

import { useState } from "react";
import { ChatLauncher } from "./ChatLauncher";
import { ChatWindow } from "./ChatWindow";
import type { MessageItem } from "./ChatMessage";

const WELCOME_MESSAGE: MessageItem = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to Ekorinim House, Calabar. I am your Virtual Receptionist. How may I assist you with our rooms, rates, dining, or a reservation request today?",
};

export function VirtualReceptionist() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUserText, setLastUserText] = useState<string | null>(null);

  async function sendMessage(text: string) {
    setError(null);
    setLastUserText(text);

    const userMsg: MessageItem = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok && !data?.reply) {
        throw new Error("Unable to reach receptionist.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          reservationSummary: data.reservationSummary,
        },
      ]);
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleRetry() {
    if (lastUserText) {
      sendMessage(lastUserText);
    }
  }

  return (
    <>
      <ChatLauncher open={open} onClick={() => setOpen(true)} />
      {open && (
        <ChatWindow
          messages={messages}
          loading={loading}
          error={error}
          onSend={sendMessage}
          onRetry={handleRetry}
          onMinimize={() => setOpen(false)}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
