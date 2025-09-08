import axios from 'axios';

import { getAccessToken, getRefreshToken, saveTokens, removeTokens } from './tokenStore';
import { authClient } from './authClient';
import { API_BASE_URL } from '@env';
import Constants from 'expo-constants';

// Prefer .env value via @env first, then Constants.expoConfig.extra.API_URL (production), then Expo public env, then generic env, then localhost
export const API_BASE =
  API_BASE_URL ||
  Constants.expoConfig?.extra?.API_URL ||
  (process.env.EXPO_PUBLIC_API_URL as string | undefined) ||
  (process.env.API_URL as string | undefined) ||
  'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Cache-Control': 'no-cache',
    Pragma: 'no-cache',
  },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (err: any) => void;
  config: any;
}> = [];
let authFailureHandler: null | (() => Promise<void> | void) = null;

export const setAuthFailureHandler = (handler: null | (() => Promise<void> | void)) => {
  authFailureHandler = handler;
};

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject, config }) => {
    if (error) {
      reject(error);
    } else {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      resolve(apiClient(config));
    }
  });
  failedQueue = [];
};

apiClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest });
        });
      }

      isRefreshing = true;

      try {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available');

        const resp = await authClient.post('/auth/refresh', { refreshToken });

        const newAccess = resp.data?.session?.access_token;
        const newRefresh = resp.data?.session?.refresh_token ?? refreshToken;

        if (!newAccess) throw new Error('No access token in refresh response');

        await saveTokens(newAccess, newRefresh);
        processQueue(null, newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return apiClient(originalRequest);
      } catch (err) {
        processQueue(err, null);
        if (authFailureHandler) {
          await authFailureHandler();
        } else {
          await removeTokens();
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
