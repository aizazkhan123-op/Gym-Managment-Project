import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Dumbbell, Flame, HeartPulse, Trophy, Users, Zap } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/membership";
import hero1png from "@/assets/hero1.png";
import hero2png from "@/assets/hero2.png";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "IronCore — Premium Gym & Membership" },
      { name: "description", content: "Premium gym with elite training, smart membership management, and a member dashboard." },
    ],
  }),
});

const stats = [
  { label: "Active Members", value: "12K+", icon: Users },
  { label: "Expert Trainers", value: "80+", icon: Trophy },
  { label: "Daily Workouts", value: "240", icon: Flame },
  { label: "Locations", value: "16", icon: Zap },
];

const features = [
  { icon: Dumbbell, title: "Elite Equipment", desc: "Hammer Strength, Eleiko, and Rogue across every floor." },
  { icon: HeartPulse, title: "Smart Tracking", desc: "Membership countdown, attendance, and progress analytics." },
  { icon: Flame, title: "World-Class Coaches", desc: "Certified personal trainers and nutrition specialists." },
  { icon: Trophy, title: "Group Classes", desc: "HIIT, yoga, spin, boxing — daily, all skill levels." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />

      {/* HERO */}
<section className="relative min-h-screen overflow-hidden flex items-center">

  {/* Background Image */}
  <img
    src={hero1png}
    alt="Gym Background"
    className="absolute inset-0 w-full h-full object-cover opacity-100"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/15" />

  {/* Red Glow Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-red-900/20" />

  {/* Content */}
  <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
    <div className="max-w-2xl">

      <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-black/40 px-4 py-1.5 text-xs uppercase tracking-widest text-red-500 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        New season starts now
      </span>

      <h1 className="mt-6 text-5xl md:text-7xl font-black leading-[1.05] text-white">
        Forge your{" "}
        <span className="text-red-500">
          strongest
        </span>{" "}
        self.
      </h1>

      <p className="mt-6 text-lg text-gray-300 max-w-xl">
        IronCore is a premium gym and complete membership management
        platform. Train hard, track everything, and unleash your potential.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/signup">
          <Button
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white h-12 px-7 text-base shadow-[0_0_25px_rgba(255,0,0,0.5)]"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>

        <Link to="/plans">
          <Button
            size="lg"
            variant="outline"
            className="h-12 px-7 text-base border-red-500/40 bg-black/20 text-white hover:bg-red-500/10"
          >
            View Plans
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-3xl font-bold text-red-500">
              {s.value}
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>
      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">Everything you need to <span className="text-neon">win</span></h2>
          <p className="mt-4 text-muted-foreground">A serious gym deserves serious tools. Here's what's inside.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl bg-gradient-card border border-border p-6 hover:border-neon/60 hover:-translate-y-1 transition-all"
            >
              <div className="h-12 w-12 grid place-items-center rounded-xl bg-neon/10 text-neon group-hover:shadow-neon transition">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-bold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

     {/* PRICING PREVIEW */}
<section className="mx-auto max-w-7xl px-6 py-16">

  <div className="text-center">
    <h2 className="text-4xl md:text-5xl font-bold">
      Membership <span className="text-neon">Plans</span>
    </h2>

    <p className="mt-3 text-muted-foreground">
      Pick a plan. Cancel anytime.
    </p>
  </div>

  <div className="mt-12 grid md:grid-cols-3 gap-6">
    {PLANS.map((p, i) => (
      <motion.div
        key={p.id}

        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}

        transition={{
          duration: 0.5,
          delay: i * 0.08
        }}

        whileHover={{
          y: -8,
          transition: { duration: 0.25 }
        }}

        className={`group relative rounded-2xl p-8 border transition-all ${
          p.popular
            ? "border-neon shadow-neon bg-gradient-card hover:border-neon/60"
            : "border-border bg-card hover:border-neon/40"
        }`}
      >

        {p.popular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
            Most popular
          </div>
        )}

        <div className="text-sm uppercase tracking-widest text-muted-foreground">
          {p.name}
        </div>

        <div className="mt-2 text-5xl font-black">
          ${p.price}
          <span className="text-base text-muted-foreground font-normal">
            /{p.duration.split(" ")[0]}mo
          </span>
        </div>

        <div className="mt-1 text-sm text-neon">
          {p.duration}
        </div>

        <ul className="mt-6 space-y-3 text-sm">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-neon" />
              {f}
            </li>
          ))}
        </ul>

        <Link to="/plans" className="block mt-8">
          <Button
            className={`w-full h-11 ${
              p.popular
                ? "bg-gradient-primary text-primary-foreground shadow-neon"
                : ""
            }`}
            variant={p.popular ? "default" : "outline"}
          >
            Choose {p.name}
          </Button>
        </Link>

      </motion.div>
    ))}
  </div>
</section>
      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-3xl border border-neon/40 bg-gradient-card shadow-neon p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <img src={hero2png} alt="Athlete running on treadmill in gym" width={1536} height={1024} className="absolute inset-0 w-full h-full object-cover opacity-70" />
          <h2 className="relative text-4xl md:text-5xl font-bold">Ready to lift heavier?</h2>
          <p className="relative mt-3 text-muted-foreground">Join 12,000+ members forging their best selves at IronCore.</p>
          <Link to="/signup" className="relative inline-block mt-8">
            <Button size="lg" className="h-12 px-8 bg-gradient-primary text-primary-foreground shadow-neon hover:opacity-90">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
