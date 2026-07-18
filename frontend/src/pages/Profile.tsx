import { useAuth } from "../hooks/useAuth";
import { Card } from "../components/ui/Card";
import { formatDate } from "../lib/utils";

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold mb-8">Profile</h1>

      <Card className="p-6 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold font-display text-xl font-semibold border border-gold/30">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-ink">{user.name}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">Member since</p>
          <p className="text-sm text-ink">{formatDate(user.createdAt)}</p>
        </div>
      </Card>
    </div>
  );
}
