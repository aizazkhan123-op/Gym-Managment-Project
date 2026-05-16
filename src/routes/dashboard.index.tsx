import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, CalendarCheck, CreditCard, Flame, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "@/lib/auth-context";
import { daysBetween, formatDate } from "@/lib/membership";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

const activity = [
  { day: "Mon", workouts: 1, cal: 320 },
  { day: "Tue", workouts: 2, cal: 540 },
  { day: "Wed", workouts: 1, cal: 410 },
  { day: "Thu", workouts: 0, cal: 0 },
  { day: "Fri", workouts: 2, cal: 600 },
  { day: "Sat", workouts: 1, cal: 480 },
  { day: "Sun", workouts: 1, cal: 360 },
];

function Stat({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: any;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border p-5 ${accent ? "border-neon/60 bg-gradient-card shadow-neon" : "border-border bg-card"}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon className={`h-5 w-5 ${accent ? "text-neon" : "text-muted-foreground"}`} />
      </div>
      <div className="mt-2 text-3xl font-bold">{value}</div>
    </motion.div>
  );
}

function Overview() {
  const { user } = useAuth();
  const m = user?.membership;
  const remaining = m ? daysBetween(new Date(), m.endDate) : 0;
  const total = m ? daysBetween(m.startDate, m.endDate) : 0;
  const pct = total ? Math.max(0, Math.min(100, (remaining / total) * 100)) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Welcome back, <span className="text-neon">{user?.name}</span> 💪
        </h2>
        <p className="text-sm text-muted-foreground">Here's your training snapshot for the week.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Activity} label="Membership" value={m?.plan ?? "None"} accent />
        <Stat icon={CalendarCheck} label="Days remaining" value={String(remaining)} />
        <Stat icon={Flame} label="Calories this week" value="2,710" />
        <Stat icon={TrendingUp} label="Workout streak" value="12d" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Weekly activity</h3>
            <span className="text-xs text-muted-foreground">Last 7 days</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activity} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.86 0.24 142)" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="oklch(0.86 0.24 142)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 150)" />
                <XAxis dataKey="day" stroke="oklch(0.7 0.02 150)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.02 150)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.17 0.012 150)",
                    border: "1px solid oklch(0.25 0.02 150)",
                    borderRadius: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="cal"
                  stroke="oklch(0.86 0.24 142)"
                  fillOpacity={1}
                  fill="url(#g1)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-gradient-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Membership status</h3>
            <CreditCard className="h-5 w-5 text-neon" />
          </div>
          {m ? (
            <>
              <div className="mt-6">
                <div className="text-4xl font-black text-neon glow-text">{remaining}</div>
                <div className="text-xs text-muted-foreground">days remaining</div>
              </div>
              <Progress value={pct} className="mt-4 h-2" />
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plan</span>
                  <span className="font-semibold">{m.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Started</span>
                  <span>{formatDate(m.startDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expires</span>
                  <span>{formatDate(m.endDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span
                    className={`uppercase text-xs font-bold ${m.status === "active" ? "text-neon" : "text-yellow-400"}`}
                  >
                    {m.status}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">
              You don't have an active membership yet. Visit the Plans page to get started.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
