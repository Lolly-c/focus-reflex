import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { apiClient } from '../clients';

const DEVICE_TOKEN_ID_KEY = 'device_token_id';

export interface PushTokenData {
  expoPushToken: string;
  deviceType: string;
  deviceId: string;
}

export interface NotificationData {
  type?: string;
  gameType?: string;
}

export class PushService {
  private static handleRegistrationError(errorMessage: string): void {
    console.error('Push notification error:', errorMessage);
  }

  static async registerForPushNotifications(): Promise<string | undefined> {
    // Configure Android notification channel
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (!Device.isDevice) {
      this.handleRegistrationError('Must use physical device for push notifications');
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      this.handleRegistrationError(
        'Permission not granted to get push token for push notification!',
      );
      return;
    }

    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;

    if (!projectId) {
      this.handleRegistrationError('Project ID not found');
      return;
    }

    try {
      const pushTokenString = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;

      console.log('Expo Push Token:', pushTokenString);
      return pushTokenString;
    } catch (error) {
      this.handleRegistrationError(`Failed to get push token: ${error}`);
      return;
    }
  }

  static async registerTokenWithBackend(token: string): Promise<void> {
    const payload: PushTokenData = {
      expoPushToken: token,
      deviceType: Platform.OS,
      deviceId: Device.modelName ?? 'unknown',
    };
    const { data } = await apiClient.post('/notifications/register-token', payload);
    const tokenId = data?.data?.id;
    if (tokenId) await SecureStore.setItemAsync(DEVICE_TOKEN_ID_KEY, tokenId);
    console.log('Push token registered with backend successfully');
  }

  static async sendTestNotification(): Promise<void> {
    try {
      await apiClient.post('/notifications/test');
      console.log('Test notification sent successfully');
    } catch (error) {
      console.error('Failed to send test notification:', error);
      throw error;
    }
  }

  static async removeTokenOnBackend(): Promise<void> {
    const tokenId = await SecureStore.getItemAsync(DEVICE_TOKEN_ID_KEY);
    if (!tokenId) return;
    try {
      await apiClient.delete(`/notifications/remove-token/${tokenId}`);
    } finally {
      await SecureStore.deleteItemAsync(DEVICE_TOKEN_ID_KEY);
    }
  }

  // опційно — інспектнути всі токени юзера
  static async fetchMyDeviceTokens() {
    const { data } = await apiClient.get('/notifications/device-tokens');
    return data?.data ?? [];
  }

  // бізнес-тригери
  static async sendGameNotification(gameType: string, message: string, data?: Record<string, any>) {
    await apiClient.post('/notifications/game', { userId: undefined, gameType, message, data });
  }

  static async sendAchievementNotification(achievement: string, description: string) {
    await apiClient.post('/notifications/achievement', { userId: undefined, achievement, description });
  }

  static async sendDailyReminder(message?: string) {
    await apiClient.post('/notifications/daily-reminder', { userId: undefined, message });
  }

  static setupNotificationHandler(): void {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
  }
}
