import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "user" | "admin";
export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  membership?: {
    plan: "1 Month" | "6 Month" | "12 Month";
    startDate: string;
    endDate: string;
    status: "active" | "expired" | "pending";
  };
};

type AuthCtx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const KEY = "ironcore_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" && localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (typeof window !== "undefined") {
      if (u) localStorage.setItem(KEY, JSON.stringify(u));
      else localStorage.removeItem(KEY);
    }
  };

  const login: AuthCtx["login"] = async (email) => {
    const isAdmin = email.toLowerCase().includes("admin");
    const u: User = {
      id: crypto.randomUUID(),
      name: isAdmin ? "Admin" : email.split("@")[0],
      email,
      role: isAdmin ? "admin" : "user",
      membership: isAdmin
        ? undefined
        : {
            plan: "6 Month",
            startDate: new Date(Date.now() - 30 * 86400000).toISOString(),
            endDate: new Date(Date.now() + 150 * 86400000).toISOString(),
            status: "active",
          },
    };
    persist(u);
    return u;
  };

  const signup: AuthCtx["signup"] = async (name, email) => {
    const u: User = { id: crypto.randomUUID(), name, email, role: "user" };
    persist(u);
    return u;
  };

  const logout = () => persist(null);
  const updateUser = (patch: Partial<User>) => user && persist({ ...user, ...patch });

  return (
    <Ctx.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
