import {
  useCallback,
  useState,
  type ReactNode,
} from 'react';

import { AuthContext } from './auth-context';
import { authService } from '../services/auth.service';
import type {
  AuthTokenResponse,
  LoginRequest,
} from '../types/auth.types';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem('skillio_token')
  );

  const login = useCallback(async (data: LoginRequest) => {
    const response: AuthTokenResponse = await authService.login(data);

    sessionStorage.setItem('skillio_token', response.accessToken);
    setToken(response.accessToken);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('skillio_token');
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        isLoading: false,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
