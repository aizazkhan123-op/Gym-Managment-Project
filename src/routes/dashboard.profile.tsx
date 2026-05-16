import { createFileRoute } from "@tanstack/react-router";
import { Camera } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/profile")({ component: ProfilePage });

function ProfilePage() {
  const { user, updateUser } = useAuth();
  if (!user) return null;

  const onSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    updateUser({ name: String(f.get("name")), email: String(f.get("email")) });
    toast.success("Profile updated");
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h2 className="text-2xl font-bold">Profile</h2>

      <div className="rounded-2xl border border-border bg-gradient-card p-8 flex items-center gap-6">
        <div className="relative">
          <Avatar className="h-20 w-20 border-2 border-neon shadow-neon">
            <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xl font-bold">
              {user.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-neon text-primary-foreground grid place-items-center shadow-neon">
            <Camera className="h-3.5 w-3.5" />
          </button>
        </div>
        <div>
          <div className="text-xl font-bold">{user.name}</div>
          <div className="text-sm text-muted-foreground">{user.email}</div>
        </div>
      </div>

      <form onSubmit={onSave} className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h3 className="font-semibold">Edit details</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" defaultValue={user.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue={user.email} />
          </div>
        </div>
        <Button type="submit" className="bg-gradient-primary text-primary-foreground shadow-neon">
          Save changes
        </Button>
      </form>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Password updated");
          (e.target as HTMLFormElement).reset();
        }}
        className="rounded-2xl border border-border bg-card p-6 space-y-4"
      >
        <h3 className="font-semibold">Change password</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Current</Label>
            <Input type="password" required />
          </div>
          <div className="space-y-2">
            <Label>New password</Label>
            <Input type="password" required />
          </div>
        </div>
        <Button type="submit" variant="outline">
          Update password
        </Button>
      </form>
    </div>
  );
}
