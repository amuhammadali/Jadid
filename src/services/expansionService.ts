import {
  CertificateItem,
  CommunityPost,
  LeaderboardEntry,
  LessonReviewRequest,
  LessonReviewResult,
  QuizQuestion,
  QuizResult,
} from '../types';
import { apiClient, simulateNetworkDelay, USE_MOCK_API } from './api';

const MOCK_QUIZ: QuizQuestion[] = [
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
];

let MOCK_POSTS: CommunityPost[] = [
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

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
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

const MOCK_CERTIFICATES: CertificateItem[] = [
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
];

export const expansionService = {
  async getQuizQuestions(): Promise<QuizQuestion[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(250);
      return MOCK_QUIZ;
    }
    const { data } = await apiClient.get<QuizQuestion[]>('/quiz/questions');
    return data;
  },

  async submitQuiz(answers: number[]): Promise<QuizResult> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(400);
      let score = 0;
      MOCK_QUIZ.forEach((q, i) => {
        if (answers[i] === q.correctIndex) score += 1;
      });
      const total = MOCK_QUIZ.length;
      const percentage = Math.round((score / total) * 100);
      const earnedPoints = score * 30;
      const certificateIssued = percentage >= 80;
      if (certificateIssued) {
        MOCK_CERTIFICATES.unshift({
          id: `cert-${Date.now()}`,
          title: {
            uz_lat: 'Jadid pedagogikasi attestatsiyasi',
            uz_cyr: 'Жадид педагогикаси аттестацияси',
          },
          issuedAt: new Date().toISOString().split('T')[0],
          score: percentage,
          verificationCode: `JADID-${Math.floor(100000 + Math.random() * 900000)}`,
        });
      }
      return { score, total, percentage, earnedPoints, certificateIssued };
    }
    const { data } = await apiClient.post<QuizResult>('/quiz/submit', { answers });
    return data;
  },

  async reviewLesson(req: LessonReviewRequest): Promise<LessonReviewResult> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(700);
      const text = req.content.toLowerCase();
      let score = 68;
      const strengths: string[] = [];
      const improvements: string[] = [];
      if (text.includes('savol') || text.includes('munozara')) {
        score += 10;
        strengths.push('Oʻquvchilarni faol savol-javob va munozaraga jalb etish koʻzda tutilgan.');
      } else {
        improvements.push('Darsga kamida 5 daqiqalik ochiq munozara yoki muammoli savol qoʻshing.');
      }
      if (text.includes('guruh') || text.includes('jamoa')) {
        score += 10;
        strengths.push('Jamoaviy hamkorlik va amaliy mashgʻulot elementlari mavjud.');
      } else {
        improvements.push('Kichik guruhlarda ishlash topshirigʻini qoʻshish tavsiya etiladi.');
      }
      if (text.includes('axloq') || text.includes('tarbiya') || text.includes('hayot')) {
        score += 8;
        strengths.push('Mavzu hayotiy misollar va tarbiyaviy maqsad bilan bogʻlangan.');
      } else {
        improvements.push('Mavzuni real hayotiy vaziyat va maʼnaviy qadriyatlar bilan bogʻlang.');
      }
      if (strengths.length === 0) {
        strengths.push(`${req.subject} boʻyicha tizimli reja tuzilgan.`);
      }
      return {
        overallScore: Math.min(98, score),
        jadidAlignment: `«${req.title || 'Dars rejasi'}» Abdulla Avloniy va Munavvarqori mezonlari asosida tahlil qilindi.`,
        strengths,
        improvements,
        suggestedMentorId: 'avloniy',
      };
    }
    const { data } = await apiClient.post<LessonReviewResult>('/method/review', req);
    return data;
  },

  async getCommunityPosts(): Promise<CommunityPost[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(250);
      return [...MOCK_POSTS];
    }
    const { data } = await apiClient.get<CommunityPost[]>('/community/posts');
    return data;
  },

  async createCommunityPost(payload: {
    authorName: string;
    authorRole: string;
    subject: string;
    title: string;
    content: string;
  }): Promise<CommunityPost> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(350);
      const newPost: CommunityPost = {
        id: `post-${Date.now()}`,
        authorName: payload.authorName,
        authorRole: payload.authorRole,
        authorInitials: payload.authorName
          .split(/\s+/)
          .slice(0, 2)
          .map((p) => p[0]?.toUpperCase() || '')
          .join(''),
        subject: payload.subject,
        title: payload.title,
        content: payload.content,
        likes: 1,
        createdAt: 'Hozirgina',
      };
      MOCK_POSTS = [newPost, ...MOCK_POSTS];
      return newPost;
    }
    const { data } = await apiClient.post<CommunityPost>('/community/posts', payload);
    return data;
  },

  async likeCommunityPost(id: string): Promise<CommunityPost> {
    if (USE_MOCK_API) {
      MOCK_POSTS = MOCK_POSTS.map((p) =>
        p.id === id ? { ...p, likes: p.likes + 1 } : p
      );
      return MOCK_POSTS.find((p) => p.id === id)!;
    }
    const { data } = await apiClient.post<CommunityPost>(`/community/posts/${id}/like`);
    return data;
  },

  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(250);
      return MOCK_LEADERBOARD;
    }
    const { data } = await apiClient.get<LeaderboardEntry[]>('/gamification/leaderboard');
    return data;
  },

  async getCertificates(): Promise<CertificateItem[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(250);
      return [...MOCK_CERTIFICATES];
    }
    const { data } = await apiClient.get<CertificateItem[]>('/gamification/certificates');
    return data;
  },
};
