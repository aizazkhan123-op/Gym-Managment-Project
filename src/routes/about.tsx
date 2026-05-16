import { createFileRoute } from "@tanstack/react-router";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — IronCore" },
      { name: "description", content: "About IronCore: our mission, coaches, and facilities." },
    ],
  }),
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />
      <section className="pt-32 pb-20 mx-auto max-w-4xl px-6">
        <h1 className="text-5xl font-black">
          About <span className="text-neon">IronCore</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          We built IronCore for athletes who don't settle. Our gyms combine premium equipment,
          world-class coaches, and a smart digital platform that tracks your every rep.
        </p>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            { t: "Our Mission", d: "Help every member become 1% better each day." },
            { t: "Our Coaches", d: "Olympians, ex-pros, and certified specialists." },
            { t: "Our Floor", d: "Hammer Strength, Rogue racks, Eleiko platforms." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-gradient-card p-6">
              <h3 className="font-bold text-lg">{b.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
