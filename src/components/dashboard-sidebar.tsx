import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  CreditCard,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Salad,
  User,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuth } from "@/lib/auth-context";

const items = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Membership", url: "/dashboard/membership", icon: Activity },
  { title: "Payments", url: "/dashboard/payments", icon: CreditCard },
  { title: "Workouts", url: "/dashboard/workouts", icon: Dumbbell },
  { title: "Diet Plans", url: "/dashboard/diet", icon: Salad },
  { title: "Profile", url: "/dashboard/profile", icon: User },
];

export function DashboardSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { logout, user } = useAuth();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border h-16 px-4 flex flex-row items-center gap-2">
        <span className="grid place-items-center h-9 w-9 shrink-0 rounded-lg bg-gradient-primary text-primary-foreground shadow-neon">
          <Dumbbell className="h-5 w-5" />
        </span>
        {!collapsed && (
          <span className="font-bold">
            IRON<span className="text-neon">CORE</span>
          </span>
        )}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Member</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((it) => {
                const active = path === it.url;
                return (
                  <SidebarMenuItem key={it.url}>
                    <SidebarMenuButton asChild isActive={active}>
                      <Link to={it.url} className="flex items-center gap-2">
                        <it.icon className="h-4 w-4" />
                        {!collapsed && <span>{it.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        {!collapsed && user && (
          <div className="px-2 pb-2 text-xs">
            <div className="font-semibold truncate">{user.name}</div>
            <div className="text-muted-foreground truncate">{user.email}</div>
          </div>
        )}
        <SidebarMenuButton onClick={logout} className="w-full">
          <LogOut className="h-4 w-4" /> {!collapsed && <span>Logout</span>}
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
