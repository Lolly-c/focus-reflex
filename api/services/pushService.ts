import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { apiClient } from '../clients';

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
    try {
      const payload: PushTokenData = {
        expoPushToken: token,
        deviceType: Platform.OS,
        deviceId: Device.modelName ?? 'unknown',
      };

      await apiClient.post('/notifications/register-token', payload);
      console.log('Push token registered with backend successfully');
    } catch (error) {
      console.error('Failed to register push token with backend:', error);
      throw error;
    }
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
