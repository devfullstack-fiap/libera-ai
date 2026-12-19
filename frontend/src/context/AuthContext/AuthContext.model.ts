import type { LoginCredentials } from "../../shared/model/auth.model";
import type { User } from "../../shared/model/user.model";

export interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (loginCredentials: LoginCredentials) => void;
  logout: () => void;
}