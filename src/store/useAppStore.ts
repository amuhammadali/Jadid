import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ActivityItem, ChatMessage, ChatSession } from '../types';

interface AppState {
  savedKnowledgeIds: string[];
  lastReadKnowledgeId: string | null;
  completedSimulatorIds: string[];
  completedConflictIds: string[];
  chatSessions: ChatSession[];
  activeChatId: string | null;
  recentActivities: ActivityItem[];
  toggleSaveKnowledge: (id: string) => void;
  setLastReadKnowledgeId: (id: string) => void;
  markSimulatorCompleted: (id: string) => void;
  markConflictCompleted: (id: string) => void;
  createChatSession: (mentorId: string, title: string) => string;
  setActiveChatId: (id: string | null) => void;
  addMessageToSession: (sessionId: string, message: ChatMessage) => void;
  addActivity: (activity: Omit<ActivityItem, 'id' | 'timestamp'>) => void;
}

const DEFAULT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'chat',
    title: {
      uz_lat: 'Abdulla Avloniy bilan suhbat',
      uz_cyr: 'Абдулла Авлоний билан суҳбат',
    },
    subtitle: {
      uz_lat: 'Tarbiya va zamonaviy sinf boshqaruvi',
      uz_cyr: 'Тарбия ва замонавий синф бошқаруви',
    },
    timestamp: 'Bugun, 10:30',
    route: '/(tabs)/chat',
  },
  {
    id: 'act-2',
    type: 'knowledge',
    title: {
      uz_lat: 'Turkiy guliston yoxud axloq',
      uz_cyr: 'Туркий гулистон ёхуд ахлоқ',
    },
    subtitle: {
      uz_lat: 'Elektron kutubxonada oʻqildi',
      uz_cyr: 'Электрон кутубхонада ўқилди',
    },
    timestamp: 'Kecha',
    route: '/(tabs)/knowledge',
  },
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      savedKnowledgeIds: ['k-1'],
      lastReadKnowledgeId: null,
      completedSimulatorIds: [],
      completedConflictIds: [],
      chatSessions: [],
      activeChatId: null,
      recentActivities: DEFAULT_ACTIVITIES,
      toggleSaveKnowledge: (id) =>
        set((state) => {
          const exists = state.savedKnowledgeIds.includes(id);
          return {
            savedKnowledgeIds: exists
              ? state.savedKnowledgeIds.filter((item) => item !== id)
              : [id, ...state.savedKnowledgeIds],
          };
        }),
      setLastReadKnowledgeId: (id) => set({ lastReadKnowledgeId: id }),
      markSimulatorCompleted: (id) =>
        set((state) => ({
          completedSimulatorIds: state.completedSimulatorIds.includes(id)
            ? state.completedSimulatorIds
            : [...state.completedSimulatorIds, id],
        })),
      markConflictCompleted: (id) =>
        set((state) => ({
          completedConflictIds: state.completedConflictIds.includes(id)
            ? state.completedConflictIds
            : [...state.completedConflictIds, id],
        })),
      createChatSession: (mentorId, title) => {
        const id = `chat-${Date.now()}`;
        const newSession: ChatSession = {
          id,
          mentorId,
          title,
          updatedAt: new Date().toISOString(),
          messages: [],
        };
        set((state) => ({
          chatSessions: [newSession, ...state.chatSessions],
          activeChatId: id,
        }));
        return id;
      },
      setActiveChatId: (id) => set({ activeChatId: id }),
      addMessageToSession: (sessionId, message) =>
        set((state) => ({
          chatSessions: state.chatSessions.map((session) =>
            session.id === sessionId
              ? {
                  ...session,
                  updatedAt: new Date().toISOString(),
                  messages: [...session.messages, message],
                }
              : session
          ),
        })),
      addActivity: (activity) =>
        set((state) => ({
          recentActivities: [
            {
              ...activity,
              id: `act-${Date.now()}`,
              timestamp: 'Hozirgina',
            },
            ...state.recentActivities.slice(0, 9),
          ],
        })),
    }),
    {
      name: 'jadid-ai-app-data',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
