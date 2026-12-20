export type AppLanguage = 'uz_lat' | 'uz_cyr';
export type ThemeMode = 'light' | 'dark';

export interface LocalizedText {
  uz_lat: string;
  uz_cyr: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
  roleType?: 'teacher' | 'student';
  subject?: string;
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

export interface JadidMentor {
  id: string;
  name: LocalizedText;
  years: string;
  birthPlace: LocalizedText;
  specialty: LocalizedText;
  category: 'pedagog' | 'adib' | 'publitsist' | 'tilshunos';
  shortBio: LocalizedText;
  biography: LocalizedText;
  quote: LocalizedText;
  works: LocalizedText[];
  pedagogicalViews: LocalizedText[];
  initials: string;
  accentColor: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  mentorId?: string;
  structured?: {
    source: string;
    modernInterpretation: string;
    aiRecommendation: string;
  };
}

export interface ChatSession {
  id: string;
  mentorId: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SimulatorOption {
  id: string;
  text: LocalizedText;
  isOptimal: boolean;
  score: number;
  analysis: LocalizedText;
  recommendation: LocalizedText;
}

export interface SimulatorCase {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  difficulty: 'easy' | 'medium' | 'hard';
  mentorId: string;
  situation: LocalizedText;
  options: SimulatorOption[];
}

export interface ConflictOption {
  id: string;
  text: LocalizedText;
  approach: LocalizedText;
  effectivenessScore: number;
  outcome: LocalizedText;
  jadidPrinciple: LocalizedText;
}

export interface ConflictCase {
  id: string;
  title: LocalizedText;
  parties: LocalizedText;
  context: LocalizedText;
  escalationLevel: 'past' | 'orta' | 'yuqori';
  options: ConflictOption[];
}

export interface MethodPlanRequest {
  subject: string;
  grade: string;
  topic: string;
  goal: string;
  durationMinutes: number;
}

export interface MethodPlanResponse {
  id: string;
  title: string;
  subject: string;
  grade: string;
  durationMinutes: number;
  jadidPrinciple: string;
  stages: {
    name: string;
    minutes: number;
    description: string;
    teacherAction: string;
  }[];
  assessment: string;
  homework: string;
}

export interface JadidValueItem {
  id: string;
  slug:
    | 'vatanparvarlik'
    | 'halollik'
    | 'adolat'
    | 'insonparvarlik'
    | 'masuliyat'
    | 'marifatparvarlik'
    | 'pedagogik_odob';
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: string;
  color: string;
  definition: LocalizedText;
  historicalRoot: LocalizedText;
  mentorQuote: {
    author: LocalizedText;
    text: LocalizedText;
  };
  classroomPractices: LocalizedText[];
  reflectionQuestion: LocalizedText;
}

export interface KnowledgeItem {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  year: string;
  type: 'book' | 'article' | 'hadis' | 'hikoya';
  category:
    | 'pedagogika'
    | 'tarix'
    | 'adabiyot'
    | 'metodika'
    | 'axloq'
    | 'falsafa';
  readTimeMinutes: number;
  externalUrl?: string;
  sourcePlatform?: string;
  summary: LocalizedText;
  content: LocalizedText;
  tags: LocalizedText[];
}

export interface ActivityItem {
  id: string;
  type: 'chat' | 'simulator' | 'conflict' | 'method' | 'knowledge' | 'value';
  title: LocalizedText;
  subtitle: LocalizedText;
  timestamp: string;
  route: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface QuizQuestion {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  category: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  earnedPoints: number;
  certificateIssued: boolean;
  certificateId?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorInitials: string;
  subject: string;
  title: string;
  content: string;
  likes: number;
  likedByMe?: boolean;
  createdAt: string;
}

export interface LessonReviewRequest {
  title: string;
  subject: string;
  content: string;
}

export interface LessonReviewResult {
  overallScore: number;
  jadidAlignment: string;
  strengths: string[];
  improvements: string[];
  suggestedMentorId: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  fullName: string;
  school: string;
  points: number;
  streakDays: number;
  initials: string;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuedAt: string;
  score: number;
  verificationCode: string;
}

