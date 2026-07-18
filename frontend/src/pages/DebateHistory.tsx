import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Debate } from "../types";
import { listDebatesRequest, deleteDebateRequest } from "../api/debates";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { formatDate } from "../lib/utils";

export default function DebateHistory() {
  const [debates, setDebates] = useState<Debate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refresh();
  }, []);

  function refresh() {
    setLoading(true);
    listDebatesRequest(1, 50)
      .then((res) => setDebates(res.debates))
      .finally(() => setLoading(false));
  }

  async function handleDelete(id: string) {
    await deleteDebateRequest(id);
    setDebates((prev) => prev.filter((d) => d.id !== id));
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold mb-8">Debate history</h1>

      {debates.length === 0 && <p className="text-muted">No debates yet.</p>}

      <div className="flex flex-col gap-3">
        {debates.map((d) => (
          <Card key={d.id} className="p-4 flex items-center justify-between gap-4">
            <Link to={`/debates/${d.id}`} className="flex-1 min-w-0">
              <p className="text-sm text-ink line-clamp-1 mb-1.5">{d.topic}</p>
              <div className="flex items-center gap-2">
                <Badge tone={d.status === "ACTIVE" ? "success" : "muted"}>{d.status}</Badge>
                <Badge tone="gold">You: {d.userStance}</Badge>
                <span className="text-xs text-muted">{formatDate(d.createdAt)}</span>
              </div>
            </Link>
            <Button variant="danger" size="sm" onClick={() => handleDelete(d.id)}>
              Delete
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
