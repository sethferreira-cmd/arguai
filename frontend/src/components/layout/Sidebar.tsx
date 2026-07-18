import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Debate } from "../../types";
import { listDebatesRequest } from "../../api/debates";
import { cn, formatDate } from "../../lib/utils";
import { Badge } from "../ui/Badge";

export function Sidebar() {
  const [debates, setDebates] = useState<Debate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listDebatesRequest(1, 20)
      .then((res) => setDebates(res.debates))
      .finally(() => setLoading(false));
  }, []);

  return (
    <aside className="hidden md:flex w-72 shrink-0 flex-col border-r border-border bg-surface/50">
      <div className="flex items-center justify-between px-4 py-4">
        <span className="text-xs font-mono uppercase tracking-wider text-muted">Debates</span>
        <NavLink
          to="/new"
          className="text-xs font-medium text-gold hover:text-gold/80 transition-colors"
        >
          + New
        </NavLink>
      </div>

      <nav className="flex flex-col gap-4 px-4 pb-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            cn(
              "rounded-lg px-3 py-2 text-sm transition-colors",
              isActive ? "bg-elevated text-ink" : "text-muted hover:text-ink hover:bg-elevated/50"
            )
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) =>
            cn(
              "rounded-lg px-3 py-2 text-sm transition-colors",
              isActive ? "bg-elevated text-ink" : "text-muted hover:text-ink hover:bg-elevated/50"
            )
          }
        >
          All history
        </NavLink>
      </nav>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {loading && <p className="px-3 text-sm text-muted">Loading…</p>}
        {!loading && debates.length === 0 && (
          <p className="px-3 text-sm text-muted">No debates yet. Start one!</p>
        )}
        <div className="flex flex-col gap-1">
          {debates.map((d) => (
            <NavLink
              key={d.id}
              to={`/debates/${d.id}`}
              className={({ isActive }) =>
                cn(
                  "flex flex-col gap-1 rounded-lg px-3 py-2.5 transition-colors",
                  isActive ? "bg-elevated" : "hover:bg-elevated/50"
                )
              }
            >
              <span className="text-sm text-ink line-clamp-1">{d.topic}</span>
              <div className="flex items-center gap-2">
                <Badge tone={d.status === "ACTIVE" ? "success" : "muted"}>{d.status}</Badge>
                <span className="text-[11px] text-muted">{formatDate(d.createdAt)}</span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
