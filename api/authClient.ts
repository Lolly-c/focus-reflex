import axios from 'axios';
export const AUTH_BASE = process.env.API_URL ?? 'http://192.168.51.206:3000/api';

export const authClient = axios.create({
  baseURL: AUTH_BASE,
  timeout: 10000,
});
