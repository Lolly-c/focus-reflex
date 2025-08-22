import { API_BASE_URL } from '@env';
import axios from 'axios';
export const AUTH_BASE = 'https://4ad832d6761c.ngrok-free.app/';
// API_BASE_URL ||
// (process.env.EXPO_PUBLIC_API_URL as string | undefined) ||
// (process.env.API_URL as string | undefined) ||
// 'http://localhost:3000/api';

export const authClient = axios.create({
  baseURL: AUTH_BASE,
  timeout: 10000,
});
