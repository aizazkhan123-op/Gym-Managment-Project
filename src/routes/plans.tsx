import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/membership";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";

export const Route = createFileRoute("/plans")({
  component: PlansPage,
  head: () => ({
    meta: [
      { title: "Membership Plans — IronCore" },
      { name: "description", content: "Compare 1, 6 and 12 month gym memberships at IronCore." },
    ],
  }),
});

function PlansPage() {
  const { user, updateUser } = useAuth();

  const buy = (plan: (typeof PLANS)[number]) => {
    if (!user) {
      toast.error("Please sign in to buy a membership");
      return;
    }
    const months = plan.duration.startsWith("12") ? 12 : plan.duration.startsWith("6") ? 6 : 1;
    const start = new Date();
    const end = new Date(start.getTime() + months * 30 * 86400000);
    updateUser({
      membership: {
        plan: months === 12 ? "12 Month" : months === 6 ? "6 Month" : "1 Month",
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        status: "pending",
      },
    });
    toast.success(`${plan.name} plan reserved — complete payment in dashboard`);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />
      <section className="pt-32 pb-12 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-black"
        >
          Choose your <span className="text-neon glow-text">power</span>
        </motion.h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Transparent pricing. No hidden fees. Cancel anytime.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 grid md:grid-cols-3 gap-6">
        {PLANS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative rounded-2xl p-8 border ${p.popular ? "border-neon shadow-neon bg-gradient-card scale-[1.02]" : "border-border bg-card"}`}
          >
            {p.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
                Most popular
              </div>
            )}
            <div className="text-sm uppercase tracking-widest text-muted-foreground">{p.name}</div>
            <div className="mt-3 text-5xl font-black">${p.price}</div>
            <div className="mt-1 text-sm text-neon">{p.duration}</div>
            <ul className="mt-6 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-neon" /> {f}
                </li>
              ))}
            </ul>
            {user ? (
              <Button
                onClick={() => buy(p)}
                className={`w-full mt-8 h-11 ${p.popular ? "bg-gradient-primary text-primary-foreground shadow-neon" : ""}`}
                variant={p.popular ? "default" : "outline"}
              >
                Buy Membership
              </Button>
            ) : (
              <Link to="/signup" className="block mt-8">
                <Button
                  className={`w-full h-11 ${p.popular ? "bg-gradient-primary text-primary-foreground shadow-neon" : ""}`}
                  variant={p.popular ? "default" : "outline"}
                >
                  Sign up to buy
                </Button>
              </Link>
            )}
          </motion.div>
        ))}
      </section>
      <SiteFooter />
    </div>
  );
}
