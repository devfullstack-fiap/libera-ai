import { useContext } from "react";
import type { AuthContextData } from "./AuthContext.model";
import { AuthContext } from "./AuthContext";

export const useAuth = (): AuthContextData => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }

  return context;
};