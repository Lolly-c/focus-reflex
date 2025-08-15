import { useMutation } from '@tanstack/react-query';

import { login as loginApi } from '@/api/authApi';
import { useAuth } from '@/context/AuthProvider';
import axios from 'axios';
import { API_BASE } from '@/api/clients';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
const ACCESS_KEY_RESET_PASSWORD = 'accessTokenResetPassword';

export const useLogin = () => {
  const { login } = useAuth();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      return loginApi(email, password);
    },
    onSuccess: async (data) => {
      await login(data.session.access_token, data.session.refresh_token);
    },
    onError: (err) => {},
  });
};

export const registerApi = (email: string) => {
  return axios.post(`${API_BASE}/auth/register`, { email }).then((res) => res.data);
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (email: string) => registerApi(email),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};

export const verifyEmailApi = (payload: { email: string; code: number }) => {
  return axios.post(`${API_BASE}/auth/verify-email`, payload).then((res) => res.data);
};

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: (payload: { email: string; code: number }) => verifyEmailApi(payload),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};

export const resendVerificationCodeApi = (email: string) => {
  return axios.post(`${API_BASE}/auth/resend-verification`, { email }).then((res) => res.data);
};

export const useResendVerificationCode = () => {
  return useMutation({
    mutationFn: (email: string) => resendVerificationCodeApi(email),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};

export const createPasswordApi = (payload: {
  email: string;
  password: string;
  confirmPassword: string;
}) => {
  return axios.post(`${API_BASE}/auth/set-password`, payload).then((res) => res.data);
};

export const useCreatePassword = () => {
  return useMutation({
    mutationFn: (payload: { email: string; password: string; confirmPassword: string }) =>
      createPasswordApi(payload),
  });
};

// forgot password
export const forgotPasswordApi = (email: string) => {
  return axios.post(`${API_BASE}/auth/forgot-password`, { email }).then((res) => res.data);
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (email: string) => forgotPasswordApi(email),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};

//  send reset code
export const verifyResetEmailApi = async (payload: { email: string; code: number }) => {
  const res = await axios.post(`${API_BASE}/auth/verify-reset`, payload);
  const data = res.data;

  await SecureStore.setItemAsync(ACCESS_KEY_RESET_PASSWORD, data.access_token);
  return data;
};

export const useVerifyResetEmail = () => {
  return useMutation({
    mutationFn: (payload: { email: string; code: number }) => verifyResetEmailApi(payload),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};

// create new password
export const resetPasswordApi = async (payload: { password: string; confirmPassword: string }) => {
  const token = await SecureStore.getItemAsync(ACCESS_KEY_RESET_PASSWORD);

  if (!token) throw new Error('No reset token found');

  return axios
    .post(`${API_BASE}/auth/reset-password`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => res.data);
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (payload: { email: string; password: string; confirmPassword: string }) =>
      resetPasswordApi(payload),
  });
};

// logout
export const logoutApi = () => {
  return axios.post(`${API_BASE}/auth/logout`).then((res) => res.data);
};

export const useLogout = () => {
  return useMutation({
    mutationFn: () => logoutApi(),
    onSuccess: (data) => {},
    onError: (err) => {},
  });
};
