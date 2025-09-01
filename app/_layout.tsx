import { QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import { PortalProvider } from '@gorhom/portal';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider, useAuth } from '@/context/AuthProvider';
import { queryClient } from '@/api/queryClient';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import './../global.css';

SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

SplashScreen.preventAutoHideAsync();

function AppNavigator() {
  const { accessToken, loading } = useAuth();
  const router = useRouter();
  const { expoPushToken, notification, sendTestNotification, isRegistering, error } =
    usePushNotifications();

  useEffect(() => {
    if (!loading) {
      if (accessToken) {
        router.replace('/');
      } else {
        router.replace('/auth');
      }
    }
  }, [loading, accessToken]);

  if (loading) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function Layout() {
  const [loaded] = useFonts({});

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView>
      <PortalProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <AuthProvider>
              <AppNavigator />
            </AuthProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </PortalProvider>
    </GestureHandlerRootView>
  );
}
