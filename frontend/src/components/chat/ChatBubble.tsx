import { Message } from "../../types";
import { cn } from "../../lib/utils";
import { ScoreCard } from "./ScoreCard";
import { FallacyTag } from "./FallacyTag";

export function ChatBubble({ message }: { message: Message }) {
  const isUser = message.sender === "USER";

  return (
    <div className={cn("flex w-full animate-bubble-in", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("flex max-w-[85%] flex-col gap-2", isUser ? "items-end" : "items-start")}>
        <div className="flex items-center gap-2 px-1">
          <span className={cn("text-xs font-mono uppercase tracking-wider", isUser ? "text-gold" : "text-indigo")}>
            {isUser ? "You" : "ArguAI"}
          </span>
        </div>

        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-sm",
            isUser
              ? "rounded-tr-sm bg-gold/10 border border-gold/30 text-ink"
              : "rounded-tl-sm bg-elevated border border-border text-ink"
          )}
        >
          {message.content}
        </div>

        {isUser && message.fallacies && message.fallacies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-1">
            {message.fallacies.map((f) => (
              <FallacyTag key={f.id} fallacy={f} />
            ))}
          </div>
        )}

        {isUser && message.score && <ScoreCard score={message.score} />}
      </div>
    </div>
  );
}
