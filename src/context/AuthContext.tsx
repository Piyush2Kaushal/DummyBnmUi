import React, { createContext, useContext, useState, useCallback } from "react";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  initials: string;
  tier: "Retail" | "Trade Starter" | "Trade Silver" | "Trade Gold";
  isGuest: boolean;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAsGuest: () => void;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
};

type RegisterData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  businessName?: string;
};

const AuthContext = createContext<AuthState | null>(null);

const DEMO_USER: AuthUser = {
  id: "usr_001",
  name: "Jamie Davies",
  email: "jamie@fixhub.co.uk",
  initials: "JD",
  tier: "Trade Silver",
  isGuest: false,
};

const GUEST_USER: AuthUser = {
  id: "guest_001",
  name: "Guest",
  email: "",
  initials: "G",
  tier: "Retail",
  isGuest: true,
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (_email: string, _password: string) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600));
    setUser(DEMO_USER);
  }, []);

  const loginAsGuest = useCallback(() => {
    setUser(GUEST_USER);
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    await new Promise((r) => setTimeout(r, 800));
    setUser({
      id: "usr_new",
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      initials: `${data.firstName[0]}${data.lastName[0]}`.toUpperCase(),
      tier: "Retail",
      isGuest: false,
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user && !user.isGuest,
        isGuest: !!user?.isGuest,
        login,
        loginAsGuest,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
