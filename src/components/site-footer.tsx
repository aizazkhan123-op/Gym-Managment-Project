export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-background/60 py-10 mt-20">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="font-bold text-lg mb-3">
            IRON<span className="text-neon">CORE</span>
          </h4>
          <p className="text-muted-foreground">
            Forge your strongest self. Premium gym & coaching.
          </p>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Company</h5>
          <ul className="space-y-2 text-muted-foreground">
            <li>About</li>
            <li>Trainers</li>
            <li>Careers</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Support</h5>
          <ul className="space-y-2 text-muted-foreground">
            <li>Help Center</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Hours</h5>
          <ul className="space-y-2 text-muted-foreground">
            <li>Mon–Fri 5am–11pm</li>
            <li>Sat–Sun 7am–9pm</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground mt-8">
        © {new Date().getFullYear()} IronCore Gym
      </div>
    </footer>
  );
}
