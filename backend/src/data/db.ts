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
  QuizQuestion,
} from '../../../src/types';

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

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    category: 'Pedagogika',
    question: {
      uz_lat: '«Tarbiya biz uchun yo hayot – yo mamot» hikmati qaysi jadid mutafakkiriga tegishli?',
      uz_cyr: '«Тарбия биз учун ё ҳаёт – ё мамот» ҳикмати қайси жадид мутафаккирига тегишли?',
    },
    options: [
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
      { uz_lat: 'Munavvarqori', uz_cyr: 'Мунавварқори' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulla Avloniy ushbu mashhur fikrni «Turkiy guliston yoxud axloq» asarida yozgan.',
      uz_cyr: 'Абдулла Авлоний ушбу машҳур фикрни «Туркий гулистон ёхуд ахлоқ» асарида ёзган.',
    },
  },
  {
    id: 'q-2',
    category: 'Metodika',
    question: {
      uz_lat: 'Toshkentda ilk «usuli savtiya» (tovush metodi) maktabini kim ochgan?',
      uz_cyr: 'Тошкентда илк «усули савтия» (товуш методи) мактабини ким очган?',
    },
    options: [
      { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      { uz_lat: 'Munavvarqori Abdurashidxonov', uz_cyr: 'Мунавварқори Абдурашидхонов' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
      { uz_lat: 'Choʻlpon', uz_cyr: 'Чўлпон' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Munavvarqori 1901-yilda Toshkentda usuli savtiya maktabini ochib, «Adibi avval» darsligini yaratgan.',
      uz_cyr: 'Мунавварқори 1901 йилда Тошкентда усули савтия мактабини очиб, «Адиби аввал» дарслигини яратган.',
    },
  },
  {
    id: 'q-3',
    category: 'Til va Maʼrifat',
    question: {
      uz_lat: '«Ikki emas, toʻrt til lozim» maqolasi muallifi kim?',
      uz_cyr: '«Икки эмас, тўрт тил лозим» мақоласи муаллифи ким?',
    },
    options: [
      { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
      { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Hamza Hakimzoda', uz_cyr: 'Ҳамза Ҳакимзода' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Mahmudxoʻja Behbudiy 1913-yilda «Oyina» jurnalida koʻp tillilikning ahamiyatini asoslab bergan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий 1913 йилда «Ойина» журналида кўп тиллиликнинг аҳамиятини асослаб берган.',
    },
  },
  {
    id: 'q-4',
    category: 'Oila va Tarbiya',
    question: {
      uz_lat: 'Abdurauf Fitratning oila va bola tarbiyasiga bagʻishlangan asari qaysi?',
      uz_cyr: 'Абдурауф Фитратнинг оила ва бола тарбиясига бағишланган асари қайси?',
    },
    options: [
      { uz_lat: 'Padarkush', uz_cyr: 'Падаркуш' },
      { uz_lat: 'Lugʻati sitta al-sina', uz_cyr: 'Луғати ситта ал-сина' },
      { uz_lat: 'Oila', uz_cyr: 'Оила' },
      { uz_lat: 'Birinchi muallim', uz_cyr: 'Биринчи муаллим' },
    ],
    correctIndex: 2,
    explanation: {
      uz_lat: 'Fitrat 1914-yilda «Oila» asarida jismoniy, aqliy va axloqiy tarbiya uygʻunligini bayon qilgan.',
      uz_cyr: 'Фитрат 1914 йилда «Оила» асарида жисмоний, ақлий ва ахлоқий тарбия уйғунлигини баён қилган.',
    },
  },
  {
    id: 'q-5',
    category: 'Tarix',
    question: {
      uz_lat: 'Olti tilda lugʻat («Lugʻati sitta al-sina») tuzgan va Toʻraqoʻrgʻonda bosmaxona ochgan alloma kim?',
      uz_cyr: 'Олти тилда луғат («Луғати ситта ал-сина») тузган ва Тўрақўрғонда босмахона очган аллома ким?',
    },
    options: [
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Munavvarqori', uz_cyr: 'Мунавварқори' },
      { uz_lat: 'Behbudiy', uz_cyr: 'Беҳбудий' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Isʼhoqxon Ibrat 1901-yilda «Lugʻati sitta al-sina»ni tuzgan va «Matbaai Isʼhoqiya»ni tashkil etgan.',
      uz_cyr: 'Исҳоқхон Ибрат 1901 йилда «Луғати ситта ал-сина»ни тузган ва «Матбааи Исҳоқия»ни ташкил этган.',
    },
  },
];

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
