const SUGGESTIONS = [
  "What rooms and rates do you offer?",
  "What is included with a direct booking?",
  "Do you offer CBQ airport transfers?",
  "I would like to request a reservation",
];

export function SuggestedQuestions({
  onSelect,
}: {
  onSelect: (question: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      {SUGGESTIONS.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => onSelect(q)}
          className="text-left text-xs px-2.5 py-1.5 rounded bg-warm-white border border-espresso/15 text-espresso hover:bg-cream/60 transition-colors cursor-pointer"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
