import { FormEvent, useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDebate } from "../hooks/useDebate";
import { ChatBubble } from "../components/chat/ChatBubble";
import { TypingIndicator } from "../components/chat/TypingIndicator";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { endDebateRequest } from "../api/debates";

export default function DebateRoom() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { debate, messages, loading, sending, error, sendMessage } = useDebate(id);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || sending) return;
    const content = input;
    setInput("");
    await sendMessage(content);
  }

  async function handleEnd() {
    if (!id) return;
    await endDebateRequest(id);
    navigate("/dashboard");
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!debate) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-muted">Debate not found.</p>
      </div>
    );
  }

  const isActive = debate.status === "ACTIVE";

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-6 py-4">
        <h1 className="font-display text-lg font-semibold line-clamp-1">{debate.topic}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge tone="gold">You: {debate.userStance}</Badge>
          <Badge tone="indigo">AI: {debate.aiStance}</Badge>
          <Badge tone="muted">{debate.personality.replace("_", " ")}</Badge>
          <Badge tone="muted">{debate.difficulty}</Badge>
          {isActive && (
            <Button variant="ghost" size="sm" className="ml-auto" onClick={handleEnd}>
              End debate
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} />
          ))}
          {sending && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </div>

      {error && <p className="px-6 text-sm text-danger">{error}</p>}

      <form onSubmit={handleSubmit} className="border-t border-border px-6 py-4">
        <div className="mx-auto flex max-w-3xl gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!isActive || sending}
            placeholder={isActive ? "Make your argument…" : "This debate has ended"}
            className="flex-1 rounded-lg border border-border bg-elevated px-4 py-3 text-sm focus-ring disabled:opacity-50"
          />
          <Button type="submit" disabled={!isActive || sending || !input.trim()}>
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}
