import { useCallback, useEffect, useState } from "react";
import { Debate, Message } from "../types";
import { getDebateRequest } from "../api/debates";
import { sendMessageRequest } from "../api/messages";

export function useDebate(debateId: string | undefined) {
  const [debate, setDebate] = useState<Debate | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!debateId) return;
    setLoading(true);
    try {
      const d = await getDebateRequest(debateId);
      setDebate(d);
      setMessages(d.messages ?? []);
    } catch {
      setError("Failed to load debate");
    } finally {
      setLoading(false);
    }
  }, [debateId]);

  useEffect(() => {
    load();
  }, [load]);

  async function sendMessage(content: string) {
    if (!debateId) return;
    setSending(true);
    setError(null);

    const optimisticUser: Message = {
      id: `temp-${Date.now()}`,
      debateId,
      sender: "USER",
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticUser]);

    try {
      const { userMessage, aiMessage } = await sendMessageRequest(debateId, content);
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== optimisticUser.id),
        userMessage,
        aiMessage,
      ]);
    } catch {
      setError("Failed to send argument. Please try again.");
      setMessages((prev) => prev.filter((m) => m.id !== optimisticUser.id));
    } finally {
      setSending(false);
    }
  }

  return { debate, messages, loading, sending, error, sendMessage, reload: load };
}
