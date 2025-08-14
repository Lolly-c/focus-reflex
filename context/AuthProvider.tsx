import React, { createContext, useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

import { getAccessToken, getRefreshToken, saveTokens, removeTokens } from '@/api/tokenStore';
import { authClient } from '@/api/authClient';
import { setAuthFailureHandler } from '@/api/clients';
import { queryClient } from '@/api/queryClient';
import { useRouter } from 'expo-router';
import { useLogout } from '@/hooks/useAuthActions';

type AuthContextType = {
  accessToken: string | null;
  loading: boolean;
  login: (accessToken: string, refreshToken?: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  accessToken: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

const decodeExp = (token: string): number | null => {
  try {
    const payload = jwtDecode<{ exp?: number }>(token);
    return payload.exp ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [refreshTimer, setRefreshTimer] = useState<number | null>(null);

  const { mutate: logoutMutation } = useLogout();

  useEffect(() => {
    const init = async () => {
      const token = await getAccessToken();
      const refresh = await getRefreshToken();
      if (!token && !refresh) {
        setLoading(false);
        return;
      }

      if (token) {
        const exp = decodeExp(token);
        const nowWithBuffer = Date.now() + 90 * 1000;
        if (exp && exp > nowWithBuffer) {
          setAccessToken(token);
          scheduleProactiveRefresh(exp);
          setLoading(false);
          return;
        }
      }

      if (refresh) {
        try {
          const resp = await authClient.post('/auth/refresh', { refresh_token: refresh });
          const newAccess = resp.data?.access_token;
          const newRefresh = resp.data?.refresh_token ?? refresh;
          if (newAccess) {
            await saveTokens(newAccess, newRefresh);
            setAccessToken(newAccess);
            const exp = decodeExp(newAccess);
            if (exp) scheduleProactiveRefresh(exp);
          }
        } catch (err) {
          await removeTokens();
        }
      }
      setLoading(false);
    };

    init();
  }, []);

  const login = async (access: string, refresh?: string) => {
    await saveTokens(access, refresh);
    setAccessToken(access);
    const exp = decodeExp(access);
    if (exp) scheduleProactiveRefresh(exp);
    queryClient.invalidateQueries({ queryKey: ['profile'] });
  };

  const logout = async () => {
    await removeTokens();
    logoutMutation();
    setAccessToken(null);
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      setRefreshTimer(null);
    }
    queryClient.clear();
    router.replace('/auth');
  };

  const scheduleProactiveRefresh = (expMs: number) => {
    const now = Date.now();
    const delay = Math.max(expMs - now - 60 * 1000, 5 * 1000);
    if (refreshTimer) clearTimeout(refreshTimer);
    const timer = setTimeout(async () => {
      try {
        const refresh = await getRefreshToken();
        if (!refresh) {
          await logout();
          return;
        }
        const resp = await authClient.post('/auth/refresh', { refresh_token: refresh });
        const newAccess = resp.data?.access_token;
        const newRefresh = resp.data?.refresh_token ?? refresh;
        if (newAccess) {
          await saveTokens(newAccess, newRefresh);
          setAccessToken(newAccess);
          const nextExp = decodeExp(newAccess);
          if (nextExp) scheduleProactiveRefresh(nextExp);
        } else {
          await logout();
        }
      } catch (e) {
        await logout();
      }
    }, delay);
    setRefreshTimer(timer);
  };

  useEffect(() => {
    setAuthFailureHandler(async () => {
      await logout();
    });
    return () => {
      setAuthFailureHandler(null);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ accessToken, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
