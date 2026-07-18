import { ReactNode } from "react";
import { Card } from "../ui/Card";

export function StatCard({
  label,
  value,
  suffix,
  accent = "text-ink",
}: {
  label: string;
  value: ReactNode;
  suffix?: string;
  accent?: string;
}) {
  return (
    <Card className="p-5">
      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-2">{label}</p>
      <p className={`font-display text-3xl font-semibold ${accent}`}>
        {value}
        {suffix && <span className="text-base text-muted ml-1">{suffix}</span>}
      </p>
    </Card>
  );
}
