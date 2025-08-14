import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_KEY = 'accessToken';
const REFRESH_KEY = 'refreshToken';
const FALLBACK = false;

export const saveTokens = async (accessToken: string, refreshToken?: string) => {
  await SecureStore.setItemAsync(ACCESS_KEY, accessToken);
  if (refreshToken) await SecureStore.setItemAsync(REFRESH_KEY, refreshToken);
  if (FALLBACK) {
    await AsyncStorage.setItem(ACCESS_KEY, accessToken);
    if (refreshToken) await AsyncStorage.setItem(REFRESH_KEY, refreshToken);
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  const t = await SecureStore.getItemAsync(ACCESS_KEY);
  if (!t && FALLBACK) return AsyncStorage.getItem(ACCESS_KEY);
  return t;
};

export const getRefreshToken = async (): Promise<string | null> => {
  const t = await SecureStore.getItemAsync(REFRESH_KEY);
  if (!t && FALLBACK) return AsyncStorage.getItem(REFRESH_KEY);
  return t;
};

export const removeTokens = async () => {
  await SecureStore.deleteItemAsync(ACCESS_KEY);
  await SecureStore.deleteItemAsync(REFRESH_KEY);
  if (FALLBACK) {
    await AsyncStorage.removeItem(ACCESS_KEY);
    await AsyncStorage.removeItem(REFRESH_KEY);
  }
};
