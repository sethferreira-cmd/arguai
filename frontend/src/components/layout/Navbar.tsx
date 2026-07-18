import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "../ui/Button";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-base/80 px-6 backdrop-blur-md">
      <Link to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
        Argu<span className="text-gold">AI</span>
      </Link>

      {user && (
        <div className="flex items-center gap-4">
          <Link to="/profile" className="text-sm text-muted hover:text-ink transition-colors">
            {user.name}
          </Link>
          <Button variant="ghost" size="sm" onClick={logout}>
            Sign out
          </Button>
        </div>
      )}
    </header>
  );
}
