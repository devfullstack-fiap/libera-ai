import { createContext } from 'react';
import type { AuthContextData } from './AuthContext.model';

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);