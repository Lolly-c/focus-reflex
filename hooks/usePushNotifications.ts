import { useEffect, useState } from 'react';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';

import { PushService, type NotificationData } from '@/api/services/pushService';

export interface UsePushNotificationsReturn {
  expoPushToken: string | null;
  notification: Notifications.Notification | undefined;
  sendTestNotification: () => Promise<void>;
  isRegistering: boolean;
  error: string | null;
}

export function usePushNotifications(enabled = true): UsePushNotificationsReturn {
  const router = useRouter();
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notifications.Notification | undefined>();
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    PushService.setupNotificationHandler();
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const registerPushNotifications = async () => {
      try {
        setIsRegistering(true);
        setError(null);

        const token = await PushService.registerForPushNotifications();

        if (token) {
          setExpoPushToken(token);
          await PushService.registerTokenWithBackend(token);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setError(errorMessage);
        console.error('Push notification setup failed:', err);
      } finally {
        setIsRegistering(false);
      }
    };

    registerPushNotifications();
  }, [enabled]);

  useEffect(() => {
    const notificationListener = Notifications.addNotificationReceivedListener((notification) => {
      setNotification(notification);
      console.log('Notification received:', notification);
    });

    const responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log('Notification response:', response);
      const data = response.notification.request.content.data as NotificationData;

      if (data?.type === 'game' && data?.gameType) {
        router.push(`/`);
      } else if (data?.type === 'profile') {
        router.push('/profile');
      } else if (data?.type === 'achievement') {
        router.push('/profile');
      } else if (data?.type === 'reminder') {
        router.push('/');
      }
    });

    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, [router]);

  const sendTestNotification = async (): Promise<void> => {
    try {
      await PushService.sendTestNotification();
    } catch (err) {
      console.error('Failed to send test notification:', err);
      throw err;
    }
  };

  return {
    expoPushToken,
    notification,
    sendTestNotification,
    isRegistering,
    error,
  };
}
