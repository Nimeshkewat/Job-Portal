import { useProfile } from "@/features/user/hooks/useProfile";
import { createContext, useContext, useMemo, type ReactNode } from "react";

interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isError, isLoading } = useProfile();
  const isAuthenticated = !isError && data?.success ? true : false;
  const value = useMemo(
    () => ({ isAuthenticated, isLoading }),
    [isAuthenticated, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}

export default AuthProvider;
