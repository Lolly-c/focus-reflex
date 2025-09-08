import { useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View, Text, ActivityIndicator } from 'react-native';
import { useAuth } from '@/context/AuthProvider';
import * as WebBrowser from 'expo-web-browser';

export default function AuthCallbackScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { login } = useAuth();

  useEffect(() => {
    WebBrowser.maybeCompleteAuthSession();

    const handleAuthCallback = async () => {
      try {
        // Отримуємо параметри від OAuth провайдера
        const access_token = Array.isArray(params.access_token) ? params.access_token[0] : params.access_token;
        const refresh_token = Array.isArray(params.refresh_token) ? params.refresh_token[0] : params.refresh_token;
        const error = Array.isArray(params.error) ? params.error[0] : params.error;
        const error_description = Array.isArray(params.error_description) ? params.error_description[0] : params.error_description;

        console.log('🔐 Auth Callback Params:', params);

        if (error) {
          console.error('OAuth error:', error, error_description);
          // Обробка помилки - перенаправляємо на логін
          router.replace('/login');
          return;
        }

        if (access_token && refresh_token) {
          console.log('✅ OAuth successful, saving tokens...');
          
          // Зберігаємо токени через AuthContext
          await login(access_token, refresh_token);
          
          // Перенаправляємо на головний екран
          router.replace('/');
        } else {
          console.log('⚠️ No tokens received');
          router.replace('/login');
        }
      } catch (err) {
        console.error('❌ Auth callback error:', err);
        router.replace('/login');
      }
    };

    handleAuthCallback();
  }, [params, login, router]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={{ marginTop: 16, fontSize: 16, color: '#333' }}>
        Авторизація...
      </Text>
    </View>
  );
}