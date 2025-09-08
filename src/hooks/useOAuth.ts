import { useCallback } from 'react';
import * as Linking from 'expo-linking';
import { authClient } from '@/api/authClient';

export const useOAuth = () => {
  const signInWithOAuth = useCallback(async (provider: 'google' | 'facebook' | 'apple') => {
    try {
      // Створюємо redirect URL для твоєї схеми
      const redirectTo = Linking.createURL('auth/callback');
      
      console.log('🔗 OAuth redirect URL:', redirectTo);
      
      // Викликаємо твій backend для OAuth
      const response = await authClient.post(`/auth/${provider}`, {
        redirectTo,
      });

      console.log('✅ OAuth initiated successfully');
      return response.data;
    } catch (error) {
      console.error('❌ OAuth sign in failed:', error);
      throw error;
    }
  }, []);

  return { signInWithOAuth };
}; 