import { ArgumentScore } from "../../types";
import { formatScore, scoreColor } from "../../lib/utils";

const METRICS: { key: keyof Pick<ArgumentScore, "logic" | "evidence" | "clarity" | "persuasiveness">; label: string }[] = [
  { key: "logic", label: "Logic" },
  { key: "evidence", label: "Evidence" },
  { key: "clarity", label: "Clarity" },
  { key: "persuasiveness", label: "Persuasion" },
];

export function ScoreCard({ score }: { score: ArgumentScore }) {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface px-4 py-3 animate-fade-in">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-mono uppercase tracking-wider text-muted">Argument Score</span>
        <span className={`font-mono text-lg font-semibold ${scoreColor(score.overallScore)}`}>
          {formatScore(score.overallScore)}
          <span className="text-muted text-xs">/10</span>
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        {METRICS.map((m) => (
          <div key={m.key} className="flex flex-col items-center gap-1">
            <div className="relative h-12 w-2 rounded-full bg-elevated overflow-hidden flex items-end">
              <div
                className="w-full rounded-full bg-gold transition-all duration-500"
                style={{ height: `${(score[m.key] / 10) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-muted">{m.label}</span>
            <span className="text-xs font-mono text-ink">{score[m.key]}</span>
          </div>
        ))}
      </div>

      {score.suggestion && (
        <p className="text-xs leading-relaxed text-muted border-t border-border pt-2.5">
          <span className="text-gold font-medium">Tip — </span>
          {score.suggestion}
        </p>
      )}
    </div>
  );
}
