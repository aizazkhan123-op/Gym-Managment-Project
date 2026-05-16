import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPage,
  head: () => ({ meta: [{ title: "Reset password — IronCore" }] }),
});

function ForgotPage() {
  return (
    <AuthLayout
      title="Forgot password"
      subtitle="We'll email you a reset link"
      footer={
        <>
          Remembered?{" "}
          <Link to="/login" className="text-neon hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("If that email exists, a reset link has been sent.");
        }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@ironcore.gym" />
        </div>
        <Button
          type="submit"
          className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-neon"
        >
          Send reset link
        </Button>
      </form>
    </AuthLayout>
  );
}
