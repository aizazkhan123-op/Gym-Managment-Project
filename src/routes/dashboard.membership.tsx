import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { daysBetween, formatDate, PLANS } from "@/lib/membership";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/membership")({ component: MembershipPage });

function MembershipPage() {
  const { user } = useAuth();
  const m = user?.membership;
  const remaining = m ? daysBetween(new Date(), m.endDate) : 0;
  const total = m ? daysBetween(m.startDate, m.endDate) : 0;
  const pct = total ? (remaining / total) * 100 : 0;

  return (
    <div className="space-y-6 max-w-5xl">
      <h2 className="text-2xl font-bold">Your Membership</h2>
      {m ? (
        <div className="rounded-2xl border border-neon/40 bg-gradient-card shadow-neon p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Plan</div>
              <div className="mt-1 text-3xl font-black">{m.plan}</div>
              <div
                className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${m.status === "active" ? "bg-neon/20 text-neon" : "bg-yellow-500/20 text-yellow-400"}`}
              >
                {m.status}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Started</div>
              <div className="mt-1 font-semibold">{formatDate(m.startDate)}</div>
              <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
                Expires
              </div>
              <div className="mt-1 font-semibold">{formatDate(m.endDate)}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Remaining
              </div>
              <div className="mt-1 text-4xl font-black text-neon glow-text">{remaining}d</div>
              <Progress value={pct} className="mt-3 h-2" />
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">
            No active membership. Choose a plan to get started.
          </p>
          <Link to="/plans">
            <Button className="mt-5 bg-gradient-primary text-primary-foreground shadow-neon">
              View Plans
            </Button>
          </Link>
        </div>
      )}

      <div>
        <h3 className="font-semibold mb-4">Upgrade or extend</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {PLANS.map((p) => (
            <div key={p.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="text-sm text-muted-foreground">{p.name}</div>
              <div className="text-3xl font-bold mt-1">
                ${p.price}
                <span className="text-sm text-muted-foreground font-normal">/{p.duration}</span>
              </div>
              <Link to="/plans">
                <Button variant="outline" className="w-full mt-4">
                  Choose
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
