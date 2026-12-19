import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { Platform } from 'react-native';
import { useAuthStore } from '../store/useAuthStore';

const DEFAULT_LOCAL_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:4000/v1'
    : 'http://localhost:4000/v1';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || DEFAULT_LOCAL_URL;

// Use live REST API when EXPO_PUBLIC_API_URL is explicitly configured;
// otherwise use local Mock Data with zero friction.
export const USE_MOCK_API = !process.env.EXPO_PUBLIC_API_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export async function checkBackendHealth(): Promise<{
  online: boolean;
  url: string;
}> {
  try {
    const res = await axios.get(`${API_BASE_URL}/health`, { timeout: 2500 });
    return {
      online: res.data?.status === 'ok',
      url: API_BASE_URL,
    };
  } catch {
    return {
      online: false,
      url: API_BASE_URL,
    };
  }
}

export function simulateNetworkDelay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
