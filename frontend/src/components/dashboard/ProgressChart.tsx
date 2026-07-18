import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { ProgressPoint } from "../../types";
import { Card } from "../ui/Card";
import { formatDate } from "../../lib/utils";

export function ProgressChart({ data }: { data: ProgressPoint[] }) {
  if (data.length === 0) {
    return (
      <Card className="p-5 flex items-center justify-center h-64">
        <p className="text-sm text-muted">No score history yet — your progress will appear here.</p>
      </Card>
    );
  }

  const chartData = data.map((p, i) => ({ index: i + 1, score: Number(p.score.toFixed(1)), date: p.date }));

  return (
    <Card className="p-5">
      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Score Progress</p>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={chartData} margin={{ left: -10, right: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#262B33" />
          <XAxis dataKey="index" stroke="#8A9099" fontSize={12} tickFormatter={(v) => `#${v}`} />
          <YAxis domain={[0, 10]} stroke="#8A9099" fontSize={12} />
          <Tooltip
            contentStyle={{ background: "#1C2026", border: "1px solid #262B33", borderRadius: 8 }}
            labelStyle={{ color: "#F4F1EA" }}
            labelFormatter={(_v, payload) => (payload[0] ? formatDate(payload[0].payload.date) : "")}
          />
          <Line type="monotone" dataKey="score" stroke="#E8A33D" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
