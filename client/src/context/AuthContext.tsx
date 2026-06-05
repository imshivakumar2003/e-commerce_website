import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { UserSession } from '../types';

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = LoginPayload & {
  name: string;
};

type AuthContextValue = {
  user: UserSession | null;
  login: (payload: LoginPayload) => UserSession;
  register: (payload: RegisterPayload) => UserSession;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);

  function login(payload: LoginPayload) {
    const nextUser = {
      name: payload.email.split('@')[0] || 'Customer',
      email: payload.email
    };
    setUser(nextUser);
    return nextUser;
  }

  function register(payload: RegisterPayload) {
    const nextUser = {
      name: payload.name,
      email: payload.email
    };
    setUser(nextUser);
    return nextUser;
  }

  function logout() {
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
