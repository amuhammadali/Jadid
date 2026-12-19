import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  MOCK_CONFLICT_CASES,
  MOCK_KNOWLEDGE_ITEMS,
  MOCK_MENTORS,
  MOCK_SIMULATOR_CASES,
  MOCK_VALUES,
} from '../../../src/services/mockData';
import {
  CertificateItem,
  CommunityPost,
  LeaderboardEntry,
} from '../../../src/types';
import { QUIZ_QUESTIONS_BANK } from '../../../src/services/quizData';

export interface BackendUser {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: string;
  roleType: 'teacher' | 'student';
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
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) {
    // Legacy SHA-256 fallback if old storage.json exists
    const legacy = crypto.createHash('sha256').update(password).digest('hex');
    return legacy === storedHash;
  }
  const [salt, originalHex] = parts;
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  const originalBuf = Buffer.from(originalHex, 'hex');
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

export const QUIZ_QUESTIONS = QUIZ_QUESTIONS_BANK;

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: 'Dilnoza Karimova',
    authorRole: 'Ona tili oʻqituvchisi',
    authorInitials: 'DK',
    subject: 'Ona tili',
    title: '7-sinfda «Turkiy guliston» asosida munozara darsi',
    content:
      'Bugun darsda Avloniyning «Fatonat» va «Sabr» haqidagi fikrlarini zamonaviy maktab hayoti bilan bogʻlab kichik guruhlarda muhokama oʻtkazdik. Oʻquvchilar juda faol qatnashdi!',
    likes: 18,
    createdAt: 'Bugun, 11:20',
  },
  {
    id: 'post-2',
    authorName: 'Sardorbek Tursunov',
    authorRole: 'Tarix fani oʻqituvchisi',
    authorInitials: 'ST',
    subject: 'Tarix',
    title: 'Munavvarqori usuli savtiya metodini tezkor takrorlashda qoʻllash',
    content:
      'Yangi atamalarni quruq yodlatish oʻrniga ularni hayotiy misollar va klaster usulida tushuntirish natijani 40% ga oshirdi.',
    likes: 24,
    createdAt: 'Kecha',
  },
];

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'usr-top-1',
    fullName: 'Madina Akbarova',
    school: 'Samarqand 45-maktab',
    points: 1850,
    streakDays: 14,
    initials: 'MA',
  },
  {
    rank: 2,
    userId: 'usr-top-2',
    fullName: 'Sardorbek Tursunov',
    school: 'Buxoro 12-IDUM',
    points: 1590,
    streakDays: 11,
    initials: 'ST',
  },
  {
    rank: 3,
    userId: 'usr-1',
    fullName: 'Dilnoza Karimova',
    school: 'Toshkent 110-maktab',
    points: 1240,
    streakDays: 7,
    initials: 'DK',
  },
  {
    rank: 4,
    userId: 'usr-top-4',
    fullName: 'Jasur Nematov',
    school: 'Namangan 8-maktab',
    points: 980,
    streakDays: 5,
    initials: 'JN',
  },
];

interface PersistedState {
  users: BackendUser[];
  posts: CommunityPost[];
  certificates: CertificateItem[];
  chatHistory: Array<{
    id: string;
    userId: string;
    mentorId: string;
    question: string;
    answer: string;
    createdAt: string;
  }>;
}

const STORAGE_PATH = path.join(__dirname, 'storage.json');

function loadState(): PersistedState {
  const defaultUsers: BackendUser[] = [
    {
      id: 'usr-1',
      fullName: 'Dilnoza Karimova',
      email: 'dilnoza@jadid.ai',
      passwordHash: hashPassword('123456'),
      role: 'Ona tili va adabiyot oʻqituvchisi',
      roleType: 'teacher',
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

  try {
    if (fs.existsSync(STORAGE_PATH)) {
      const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        users: parsed.users?.length ? parsed.users : defaultUsers,
        posts: parsed.posts?.length ? parsed.posts : INITIAL_POSTS,
        certificates: parsed.certificates || [],
        chatHistory: parsed.chatHistory || [],
      };
    }
  } catch {
    // Fallback to defaults if storage file is unreadable
  }

  return {
    users: defaultUsers,
    posts: INITIAL_POSTS,
    certificates: [
      {
        id: 'cert-demo-1',
        title: {
          uz_lat: 'Jadid pedagogikasi asoslari — 1-bosqich',
          uz_cyr: 'Жадид педагогикаси асослари — 1-босқич',
        },
        issuedAt: '2026-12-10',
        score: 92,
        verificationCode: 'JADID-2026-8492',
      },
    ],
    chatHistory: [],
  };
}

const state = loadState();

export function saveDb(): void {
  try {
    const data: PersistedState = {
      users: state.users,
      posts: state.posts,
      certificates: state.certificates,
      chatHistory: state.chatHistory,
    };
    fs.writeFileSync(STORAGE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Ignore write errors in read-only environments
  }
}

export const db = {
  users: state.users,
  posts: state.posts,
  certificates: state.certificates,
  chatHistory: state.chatHistory,
  leaderboard: INITIAL_LEADERBOARD,
  quizQuestions: QUIZ_QUESTIONS,
  mentors: MOCK_MENTORS,
  simulatorCases: MOCK_SIMULATOR_CASES,
  conflictCases: MOCK_CONFLICT_CASES,
  values: MOCK_VALUES,
  knowledge: MOCK_KNOWLEDGE_ITEMS,
};
