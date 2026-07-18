import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { FallacyStat } from "../../types";
import { Card } from "../ui/Card";

export function FallacyChart({ data }: { data: FallacyStat[] }) {
  if (data.length === 0) {
    return (
      <Card className="p-5 flex items-center justify-center h-64">
        <p className="text-sm text-muted">No fallacies detected yet — keep debating to build this chart.</p>
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Common Fallacies</p>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#262B33" horizontal={false} />
          <XAxis type="number" stroke="#8A9099" fontSize={12} allowDecimals={false} />
          <YAxis type="category" dataKey="type" stroke="#8A9099" fontSize={12} width={140} />
          <Tooltip
            contentStyle={{ background: "#1C2026", border: "1px solid #262B33", borderRadius: 8 }}
            labelStyle={{ color: "#F4F1EA" }}
          />
          <Bar dataKey="count" fill="#F87171" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
