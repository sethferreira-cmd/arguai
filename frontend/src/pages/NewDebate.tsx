import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Stance, Personality, Difficulty } from "../types";
import { createDebateRequest } from "../api/debates";
import { PERSONALITIES, DIFFICULTIES } from "../lib/constants";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { cn } from "../lib/utils";

export default function NewDebate() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [stance, setStance] = useState<Stance>("FOR");
  const [personality, setPersonality] = useState<Personality>("PROFESSOR");
  const [difficulty, setDifficulty] = useState<Difficulty>("INTERMEDIATE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { debate } = await createDebateRequest({ topic, userStance: stance, personality, difficulty });
      navigate(`/debates/${debate.id}`);
    } catch (err: any) {
      setError(err?.response?.data?.error?.message || "Failed to start debate");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold mb-1">Start a new debate</h1>
      <p className="text-sm text-muted mb-8">Pick your topic, your side, and your opponent.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Input
          id="topic"
          label="Debate topic"
          placeholder="e.g. Remote work is better than office work"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />

        <div>
          <p className="text-sm font-medium text-muted mb-2">Your stance</p>
          <div className="grid grid-cols-2 gap-3">
            {(["FOR", "AGAINST"] as Stance[]).map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setStance(s)}
                className={cn(
                  "rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
                  stance === s
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border bg-elevated text-muted hover:text-ink"
                )}
              >
                {s === "FOR" ? "For the topic" : "Against the topic"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted mb-2">AI personality</p>
          <div className="grid grid-cols-2 gap-3">
            {PERSONALITIES.map((p) => (
              <button
                type="button"
                key={p.value}
                onClick={() => setPersonality(p.value)}
                className={cn(
                  "flex flex-col items-start rounded-lg border px-4 py-3 text-left transition-colors",
                  personality === p.value
                    ? "border-indigo bg-indigo/10"
                    : "border-border bg-elevated hover:border-indigo/40"
                )}
              >
                <span className={cn("text-sm font-medium", personality === p.value ? "text-indigo" : "text-ink")}>
                  {p.label}
                </span>
                <span className="text-xs text-muted mt-0.5">{p.description}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted mb-2">Difficulty</p>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map((d) => (
              <button
                type="button"
                key={d.value}
                onClick={() => setDifficulty(d.value)}
                className={cn(
                  "rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
                  difficulty === d.value
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border bg-elevated text-muted hover:text-ink"
                )}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <Button type="submit" size="lg" disabled={loading || topic.trim().length < 5}>
          {loading ? "Preparing opponent…" : "Start debate"}
        </Button>
      </form>
    </div>
  );
}
