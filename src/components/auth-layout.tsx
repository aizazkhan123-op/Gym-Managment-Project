import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Dumbbell } from "lucide-react";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="hidden lg:flex relative bg-hero items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative text-center max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold">
            <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-primary text-primary-foreground shadow-neon">
              <Dumbbell className="h-6 w-6" />
            </span>
            IRON<span className="text-neon">CORE</span>
          </Link>
          <h2 className="mt-12 text-4xl font-black leading-tight">
            Train like a <span className="text-neon glow-text">champion</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join thousands of athletes building strength every day.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-8 font-bold">
            <Dumbbell className="h-5 w-5 text-neon" /> IRONCORE
          </Link>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-muted-foreground text-center">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
