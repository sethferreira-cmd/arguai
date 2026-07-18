import { Link } from "react-router-dom";
import { useStats } from "../hooks/useStats";
import { StatCard } from "../components/dashboard/StatCard";
import { FallacyChart } from "../components/dashboard/FallacyChart";
import { ProgressChart } from "../components/dashboard/ProgressChart";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { formatScore, scoreColor } from "../lib/utils";

export default function Dashboard() {
  const { overview, fallacies, progress, loading } = useStats();

  if (loading || !overview) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold">Your progress</h1>
          <p className="text-sm text-muted mt-1">Track how your arguments are improving over time.</p>
        </div>
        <Link to="/new">
          <Button>New debate</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total debates" value={overview.totalDebates} />
        <StatCard label="Completed" value={overview.totalCompleted} />
        <StatCard label="Arguments made" value={overview.totalArguments} />
        <StatCard
          label="Average score"
          value={formatScore(overview.averageScores.overall)}
          suffix="/10"
          accent={scoreColor(overview.averageScores.overall)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <ProgressChart data={progress} />
        <FallacyChart data={fallacies} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Logic" value={formatScore(overview.averageScores.logic)} suffix="/10" />
        <StatCard label="Evidence" value={formatScore(overview.averageScores.evidence)} suffix="/10" />
        <StatCard label="Clarity" value={formatScore(overview.averageScores.clarity)} suffix="/10" />
        <StatCard label="Persuasiveness" value={formatScore(overview.averageScores.persuasiveness)} suffix="/10" />
      </div>
    </div>
  );
}
