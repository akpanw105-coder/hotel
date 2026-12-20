"use client";

import { useEffect, useRef } from "react";
import { Minus, RotateCcw, X } from "lucide-react";
import { ChatMessage, type MessageItem } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { SuggestedQuestions } from "./SuggestedQuestions";

export function ChatWindow({
  messages,
  loading,
  error,
  onSend,
  onRetry,
  onMinimize,
  onClose,
}: {
  messages: MessageItem[];
  loading: boolean;
  error: string | null;
  onSend: (text: string) => void;
  onRetry: () => void;
  onMinimize: () => void;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <section
      aria-label="Ekorinim House Virtual Receptionist"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[390px] h-[540px] max-h-[82vh] z-50 bg-warm-white border border-espresso/20 rounded-md shadow-xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <header className="px-4 py-3 bg-espresso text-warm-white flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg leading-tight">
            Ekorinim House Reception
          </h2>
          <p className="text-[11px] text-cream/80">
            Virtual Receptionist · Calabar
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize chat"
            className="p-1.5 text-cream/80 hover:text-warm-white rounded cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="p-1.5 text-cream/80 hover:text-warm-white rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-warm-white"
      >
        {messages.map((m) => (
          <ChatMessage
            key={m.id}
            message={m}
            onCorrectDetails={() =>
              onSend("I would like to correct my reservation details.")
            }
          />
        ))}

        {messages.length === 1 && !loading && (
          <SuggestedQuestions onSelect={onSend} />
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-cream/70 border border-espresso/10 rounded-md px-3.5 py-2 text-xs text-taupe">
              Receptionist is typing...
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 rounded bg-cream/60 border border-espresso/15 text-xs text-espresso flex items-center justify-between gap-2">
            <span>{error}</span>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-espresso text-warm-white rounded text-[11px] cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3 h-3" /> Retry
            </button>
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput disabled={loading} onSend={onSend} />
    </section>
  );
}
