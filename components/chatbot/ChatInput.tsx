"use client";

import { Send } from "lucide-react";
import { useState } from "react";

export function ChatInput({
  disabled,
  onSend,
}: {
  disabled: boolean;
  onSend: (text: string) => void;
}) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3 border-t border-espresso/10 bg-soft-white flex items-center gap-2"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask about suites, rates, or your stay..."
        disabled={disabled}
        className="flex-1 px-3 py-2 bg-warm-white border border-espresso/20 rounded text-sm text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-espresso"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className="p-2.5 bg-espresso text-warm-white rounded hover:bg-espresso/90 disabled:opacity-40 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
