import { useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContextData } from "./AuthContext.model";
import type { User } from "../../shared/model/user.model";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const login = async (): Promise<void> => {
    setLoading(true);
    try {
      // TODO: integrar com authService/userService e atualizar user
    } finally {
      setLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    localStorage.removeItem("token");
  };

  const value: AuthContextData = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};