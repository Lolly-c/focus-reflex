import * as WebBrowser from 'expo-web-browser';
import * as AppleAuthentication from 'expo-apple-authentication';
import axios from 'axios';

import { API_BASE } from '@/api/clients';
import { useAuth } from '@/context/AuthProvider';

export const useOAuthLogin = () => {
  const { login } = useAuth();

  const signInWithProvider = async (provider: 'google' | 'facebook' | 'apple') => {
    try {
      if (provider === 'apple') {
        const credential = await AppleAuthentication.signInAsync({
          requestedScopes: [
            AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
            AppleAuthentication.AppleAuthenticationScope.EMAIL,
          ],
        });

        if (!credential.authorizationCode) {
          throw new Error('No authorizationCode returned from Apple');
        }

        const callbackRes = await axios.get(
          `${API_BASE}/auth/apple/callback?code=${credential.authorizationCode}`,
        );

        const { session } = callbackRes.data;
        await login(session.access_token, session.refresh_token);
        return callbackRes.data;
      } else {
        const { data } = await axios.get(`${API_BASE}/auth/${provider}/init`);

        const authUrl = data.authUrl;

        const result = await WebBrowser.openAuthSessionAsync(authUrl);
        console.log('%c jordan result', 'color: lime;', result);
        if (result.type !== 'success' || !result.url) {
          throw new Error('Authorization failed or cancelled');
        }

        const url = new URL(result.url);
        const accessToken = url.searchParams.get('access_token');
        const refreshToken = url.searchParams.get('refresh_token');

        if (!accessToken || !refreshToken) {
          throw new Error('Tokens not found in redirect URL');
        }

        await login(accessToken, refreshToken);

        return { accessToken, refreshToken };
      }
    } catch (error) {
      console.error(`OAuth ${provider} error:`, error);
      throw error;
    }
  };

  return { signInWithProvider };
};
