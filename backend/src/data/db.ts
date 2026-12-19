import crypto from 'crypto';
import {
  MOCK_CONFLICT_CASES,
  MOCK_KNOWLEDGE_ITEMS,
  MOCK_MENTORS,
  MOCK_SIMULATOR_CASES,
  MOCK_VALUES,
} from '../../../src/services/mockData';

export interface BackendUser {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: string;
  school?: string;
  avatarInitials: string;
  joinedAt: string;
  stats: {
    lessonsCompleted: number;
    casesSolved: number;
    chatSessions: number;
    streakDays: number;
    points: number;
  };
}

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

const initialUsers: BackendUser[] = [
  {
    id: 'usr-1',
    fullName: 'Dilnoza Karimova',
    email: 'dilnoza@jadid.ai',
    passwordHash: hashPassword('123456'),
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
  },
];

export const db = {
  users: initialUsers,
  mentors: MOCK_MENTORS,
  simulatorCases: MOCK_SIMULATOR_CASES,
  conflictCases: MOCK_CONFLICT_CASES,
  values: MOCK_VALUES,
  knowledge: MOCK_KNOWLEDGE_ITEMS,
  chatHistory: [] as Array<{
    id: string;
    userId: string;
    mentorId: string;
    question: string;
    answer: string;
    createdAt: string;
  }>,
};
