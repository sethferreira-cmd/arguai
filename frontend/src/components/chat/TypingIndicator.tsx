export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="flex flex-col gap-2 items-start">
        <span className="text-xs font-mono uppercase tracking-wider text-indigo px-1">ArguAI</span>
        <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border bg-elevated px-4 py-3.5">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo animate-pulse-dot [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-indigo animate-pulse-dot [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-indigo animate-pulse-dot [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
