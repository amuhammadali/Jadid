import { JadidMentor } from '../types';
import { apiClient, USE_MOCK_API } from './api';
import { MOCK_MENTORS } from './mockData';

export const mentorService = {
  async getMentors(): Promise<JadidMentor[]> {
    if (USE_MOCK_API) {
      return MOCK_MENTORS;
    }
    try {
      const { data } = await apiClient.get<JadidMentor[]>('/mentors', {
        timeout: 4000,
      });
      return data;
    } catch {
      return MOCK_MENTORS;
    }
  },

  async getMentorById(id: string): Promise<JadidMentor | undefined> {
    if (USE_MOCK_API) {
      return MOCK_MENTORS.find((m) => m.id === id);
    }
    try {
      const { data } = await apiClient.get<JadidMentor>(`/mentors/${id}`, {
        timeout: 4000,
      });
      return data;
    } catch {
      return MOCK_MENTORS.find((m) => m.id === id);
    }
  },
};
