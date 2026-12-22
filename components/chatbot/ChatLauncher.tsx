import { MessageSquare } from "lucide-react";

export function ChatLauncher({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  if (open) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open Virtual Receptionist"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2.5 p-3 sm:px-4 sm:py-3 bg-espresso text-warm-white rounded-full shadow-lg border border-warm-white/15 hover:bg-espresso/95 transition-all cursor-pointer"
    >
      <MessageSquare className="w-4 h-4 text-cream" />
      <span className="hidden sm:inline text-xs uppercase tracking-wider font-medium">
        Virtual Receptionist
      </span>
    </button>
  );
}
