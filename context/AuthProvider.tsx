import React, { createContext, useContext, useEffect, useState } from 'react';

import { getAccessToken, getRefreshToken, saveTokens, removeTokens } from '@/api/tokenStore';
import { setAuthFailureHandler } from '@/api/clients';
import { queryClient } from '@/api/queryClient';
import { useRouter } from 'expo-router';
import { useLogout } from '@/hooks/useAuthActions';
import { PushService } from '@/api/services/pushService';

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

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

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
        setAccessToken(token);
        setLoading(false);
        return;
      }

      setLoading(false);
    };

    init();
  }, []);

  const login = async (access: string, refresh?: string) => {
    await saveTokens(access, refresh);
    setAccessToken(access);
    queryClient.invalidateQueries({ queryKey: ['profile'] });
  };

  const logout = async () => {
    try {
      await PushService.removeTokenOnBackend();
    } catch {}
    await removeTokens();
    logoutMutation();
    setAccessToken(null);
    queryClient.clear();
    router.replace('/auth');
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
