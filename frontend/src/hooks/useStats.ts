import { useEffect, useState } from "react";
import { StatsOverview, FallacyStat, ProgressPoint } from "../types";
import { getOverviewRequest, getFallacyStatsRequest, getProgressRequest } from "../api/stats";

export function useStats() {
  const [overview, setOverview] = useState<StatsOverview | null>(null);
  const [fallacies, setFallacies] = useState<FallacyStat[]>([]);
  const [progress, setProgress] = useState<ProgressPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getOverviewRequest(), getFallacyStatsRequest(), getProgressRequest()])
      .then(([o, f, p]) => {
        setOverview(o);
        setFallacies(f);
        setProgress(p);
      })
      .finally(() => setLoading(false));
  }, []);

  return { overview, fallacies, progress, loading };
}
