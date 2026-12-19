import {
  ConflictCase,
  JadidValueItem,
  KnowledgeItem,
  MethodPlanRequest,
  MethodPlanResponse,
  SimulatorCase,
} from '../types';
import { apiClient, USE_MOCK_API } from './api';
import {
  MOCK_CONFLICT_CASES,
  MOCK_KNOWLEDGE_ITEMS,
  MOCK_SIMULATOR_CASES,
  MOCK_VALUES,
} from './mockData';

export const knowledgeService = {
  async getAll(): Promise<KnowledgeItem[]> {
    if (USE_MOCK_API) {
      return MOCK_KNOWLEDGE_ITEMS;
    }
    try {
      const { data } = await apiClient.get<KnowledgeItem[]>('/knowledge', {
        timeout: 4000,
      });
      return data;
    } catch {
      return MOCK_KNOWLEDGE_ITEMS;
    }
  },
};

export const simulatorService = {
  async getCases(): Promise<SimulatorCase[]> {
    if (USE_MOCK_API) {
      return MOCK_SIMULATOR_CASES;
    }
    try {
      const { data } = await apiClient.get<SimulatorCase[]>(
        '/simulator/cases',
        { timeout: 4000 }
      );
      return data;
    } catch {
      return MOCK_SIMULATOR_CASES;
    }
  },
};

export const conflictService = {
  async getCases(): Promise<ConflictCase[]> {
    if (USE_MOCK_API) {
      return MOCK_CONFLICT_CASES;
    }
    try {
      const { data } = await apiClient.get<ConflictCase[]>('/conflict/cases', {
        timeout: 4000,
      });
      return data;
    } catch {
      return MOCK_CONFLICT_CASES;
    }
  },
};

export const valuesService = {
  async getAll(): Promise<JadidValueItem[]> {
    if (USE_MOCK_API) {
      return MOCK_VALUES;
    }
    try {
      const { data } = await apiClient.get<JadidValueItem[]>('/values', {
        timeout: 4000,
      });
      return data;
    } catch {
      return MOCK_VALUES;
    }
  },
};

function buildLocalMethodPlan(req: MethodPlanRequest): MethodPlanResponse {
  const total = Math.max(25, req.durationMinutes || 45);
  const introMin = Math.round(total * 0.15);
  const coreMin = Math.round(total * 0.45);
  const practiceMin = Math.round(total * 0.25);
  const wrapMin = Math.max(3, total - introMin - coreMin - practiceMin);

  return {
    id: `plan-${Date.now()}`,
    title: `${req.topic} — Jadidona metodik dars rejasi`,
    subject: req.subject,
    grade: req.grade,
    durationMinutes: total,
    jadidPrinciple:
      'Abdulla Avloniyning «Fikr va axloq tarbiyasi uygʻunligi» hamda Munavvarqorining «Hayotiy misollar» metodi asosida.',
    stages: [
      {
        name: '1. Tafakkur uygʻotish (Motivatsiya)',
        minutes: introMin,
        description: `«${req.topic}» mavzusiga oid qiziqarli muammoli savol yoki jadidlar hikmati bilan darsni ochish.`,
        teacherAction:
          'Oʻquvchilarga 2 daqiqa oʻylash va juftlikda fikr almashish imkonini bering.',
      },
      {
        name: '2. Asosiy tushunchalar tahlili',
        minutes: coreMin,
        description: `Maqsad: ${req.goal}. Mavzuni sodda, tizimli va koʻrgazmali shaklda tushuntirish.`,
        teacherAction:
          'Quruq maʼruza oʻrniga savol-javob va doskada klaster tuzish usulidan foydalaning.',
      },
      {
        name: '3. Amaliy va jamoaviy topshiriq',
        minutes: practiceMin,
        description:
          'Kichik guruhlarda real hayotiy vaziyat yoki ijodiy mashq bajarish.',
        teacherAction:
          'Har bir guruhning faoliyatini kuzating va yoʻnaltiruvchi savollar bering.',
      },
      {
        name: '4. Xulosa va refleksiya',
        minutes: wrapMin,
        description:
          'Oʻquvchilarning bugungi darsdan olgan asosiy xulosalarini umumlashtirish.',
        teacherAction:
          '«Bugun men nima oʻrgandim?» tamoyili boʻyicha tezkor fikr oling.',
      },
    ],
    assessment:
      'Shakllantiruvchi (formativ) baholash: faollik, dalillash va jamoada ishlash mezonlari asosida.',
    homework: `«${req.topic}» mavzusi boʻyicha oila aʼzolari bilan muhokama qilib, 3 ta asosiy xulosa yozib kelish.`,
  };
}

export const methodService = {
  async generatePlan(req: MethodPlanRequest): Promise<MethodPlanResponse> {
    if (USE_MOCK_API) {
      return buildLocalMethodPlan(req);
    }
    try {
      const { data } = await apiClient.post<MethodPlanResponse>(
        '/method/generate',
        req,
        { timeout: 6000 }
      );
      return data;
    } catch {
      return buildLocalMethodPlan(req);
    }
  },
};
