import { User } from '../types';
import { getInitials } from '../utils/validation';
import { apiClient, simulateNetworkDelay, USE_MOCK_API } from './api';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  roleType: 'teacher' | 'student';
}

export interface AuthResponse {
  user: User;
  token: string;
}

const DEMO_USER: User = {
  id: 'usr-1',
  fullName: 'Dilnoza Karimova',
  email: 'dilnoza@jadid.ai',
  role: 'Ona tili va adabiyot oʻqituvchisi',
  school: 'Toshkent shahar 110-maktab',
  avatarInitials: 'DK',
  joinedAt: '2026-09-01',
  stats: {
    lessonsCompleted: 14,
    casesSolved: 8,
    chatSessions: 23,
    streakDays: 7,
    points: 1240,
  },
};

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(600);
      return {
        user: {
          ...DEMO_USER,
          email: payload.email.trim(),
        },
        token: 'mock-jwt-token-jadid-ai-2026',
      };
    }
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(700);
      const roleLabel =
        payload.roleType === 'student' ? 'Oʻquvchi' : 'Oʻqituvchi';
      return {
        user: {
          id: `usr-${Date.now()}`,
          fullName: payload.fullName.trim(),
          email: payload.email.trim(),
          role: roleLabel,
          roleType: payload.roleType,
          avatarInitials: getInitials(payload.fullName),
          joinedAt: new Date().toISOString().split('T')[0],
          stats: {
            lessonsCompleted: 0,
            casesSolved: 0,
            chatSessions: 0,
            streakDays: 1,
            points: 50,
          },
        },
        token: `mock-jwt-token-${Date.now()}`,
      };
    }
    const { data } = await apiClient.post<AuthResponse>('/auth/register', payload);
    return data;
  },

  async forgotPassword(email: string): Promise<{ message: string }> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(500);
      return { message: `Reset link sent to ${email}` };
    }
    const { data } = await apiClient.post<{ message: string }>(
      '/auth/forgot-password',
      { email }
    );
    return data;
  },
};
