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
import { QUIZ_QUESTIONS_BANK } from './quizData';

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
  async getQuizQuestions(
    difficulty: 'easy' | 'medium' | 'hard' = 'easy'
  ): Promise<QuizQuestion[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(220);
      return QUIZ_QUESTIONS_BANK.filter((q) => q.difficulty === difficulty);
    }
    const { data } = await apiClient.get<QuizQuestion[]>(
      `/quiz/questions?difficulty=${difficulty}`
    );
    return data;
  },

  async submitQuiz(payload: {
    answers: number[];
    difficulty: 'easy' | 'medium' | 'hard';
  }): Promise<QuizResult> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(380);
      const questions = QUIZ_QUESTIONS_BANK.filter(
        (q) => q.difficulty === payload.difficulty
      );
      let score = 0;
      questions.forEach((q, i) => {
        if (payload.answers[i] === q.correctIndex) score += 1;
      });
      const total = questions.length;
      const percentage = Math.round((score / Math.max(1, total)) * 100);
      const multiplier =
        payload.difficulty === 'hard'
          ? 40
          : payload.difficulty === 'medium'
          ? 30
          : 20;
      const earnedPoints = score * multiplier;
      const certificateIssued = percentage >= 80;
      if (certificateIssued) {
        MOCK_CERTIFICATES.unshift({
          id: `cert-${Date.now()}`,
          title: {
            uz_lat: `Jadid pedagogikasi attestatsiyasi (${payload.difficulty})`,
            uz_cyr: `Жадид педагогикаси аттестацияси (${payload.difficulty})`,
          },
          issuedAt: new Date().toISOString().split('T')[0],
          score: percentage,
          verificationCode: `JADID-${Math.floor(100000 + Math.random() * 900000)}`,
        });
      }
      return { score, total, percentage, earnedPoints, certificateIssued };
    }
    const { data } = await apiClient.post<QuizResult>('/quiz/submit', payload);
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
