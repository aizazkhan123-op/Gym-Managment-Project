import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — IronCore" },
      { name: "description", content: "Get in touch with the IronCore team." },
    ],
  }),
});

function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />
      <section className="pt-32 pb-20 mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-5xl font-black">
            Let's <span className="text-neon">talk</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Questions, partnerships, or feedback — we'd love to hear from you.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-neon" /> aizazwasif40@gmail.com
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-neon" /> 03124398366
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-neon" /> Lahore, Pakistan
            </div>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Message sent! We'll reply soon.");
            (e.target as HTMLFormElement).reset();
          }}
          className="rounded-2xl border border-border bg-gradient-card p-8 space-y-4"
        >
          <Input placeholder="Your name" required />
          <Input type="email" placeholder="Email" required />
          <Textarea placeholder="Message" rows={6} required />
          <Button
            type="submit"
            className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-neon"
          >
            Send message
          </Button>
        </form>
      </section>
      <SiteFooter />
    </div>
  );
}
