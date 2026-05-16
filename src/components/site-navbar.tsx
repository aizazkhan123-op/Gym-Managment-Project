import { Link, useRouterState } from "@tanstack/react-router";
import { Dumbbell } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";

export function SiteNavbar() {
  const { user, logout } = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const links = [
    { to: "/", label: "Home" },
    { to: "/plans", label: "Plans" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/40 backdrop-blur-xl bg-background/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid place-items-center h-9 w-9 rounded-lg bg-gradient-primary text-primary-foreground shadow-neon">
            <Dumbbell className="h-5 w-5" />
          </span>
          <span>
            IRON<span className="text-neon">CORE</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`transition-colors hover:text-neon ${path === l.to ? "text-neon" : "text-muted-foreground"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="secondary" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Button size="sm" variant="ghost" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">
                Sign in
              </Link>
              <Link to="/signup">
                <Button
                  size="sm"
                  className="bg-gradient-primary text-primary-foreground shadow-neon hover:opacity-90"
                >
                  Join Now
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
