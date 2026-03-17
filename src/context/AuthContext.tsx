import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import api from '../services/api';
import type {
  AuthUserDto,
  LoginResponse,
  RegisterPayload,
} from '../types/api.types';

// ── Helpers para leer el rol del usuario ────────────────────────────────────
type AppRole = 'user' | 'professional' | 'admin';

function getRoleFromUser(user: AuthUserDto): AppRole {
  const roleNames = user.roles.map((r) => r.name.toLowerCase());
  if (roleNames.includes('admin')) return 'admin';
  if (roleNames.includes('professional')) return 'professional';
  return 'user';
}

// ── Tipos del contexto ────────────────────────────────────────────────────────
interface AuthContextType {
  user: AuthUserDto | null;
  isAuthenticated: boolean;
  role: AppRole | null;
  isLoggingIn: boolean;
  login: (email: string, password: string) => Promise<AuthUserDto>;
  register: (payload: RegisterPayload & { role: 'user' | 'professional' }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider ──────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUserDto | null>(() => {
    try {
      const stored = localStorage.getItem('justme_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const role: AppRole | null = user ? getRoleFromUser(user) : null;
  const isAuthenticated = !!user && !!localStorage.getItem('access_token');

  // Sincronizar token con Axios al iniciar
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setUser(null);
    }
  }, []);

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = useCallback(async (email: string, password: string): Promise<AuthUserDto> => {
    setIsLoggingIn(true);
    try {
      const { data } = await api.post<LoginResponse>('/auth/login', {
        email,
        password,
      });

      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      localStorage.setItem('justme_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;  // retornamos el usuario para uso inmediato
    } finally {
      setIsLoggingIn(false);
    }
  }, []);

  // ── Register ───────────────────────────────────────────────────────────────
  const register = useCallback(
    async (payload: RegisterPayload & { role: 'user' | 'professional' }) => {
      setIsLoggingIn(true);
      try {
        // El endpoint /auth/register crea el usuario y da acceso directo
        const { data } = await api.post<LoginResponse>('/auth/register', payload);

        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('refresh_token', data.refresh_token);
        localStorage.setItem('justme_user', JSON.stringify(data.user));
        setUser(data.user);
      } finally {
        setIsLoggingIn(false);
      }
    },
    []
  );

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Si falla la llamada al backend, igual limpiamos localmente
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('justme_user');
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, role, isLoggingIn, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
