import { JadidMentor } from '../types';
import { apiClient, simulateNetworkDelay, USE_MOCK_API } from './api';
import { MOCK_MENTORS } from './mockData';

export const mentorService = {
  async getMentors(): Promise<JadidMentor[]> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(250);
      return MOCK_MENTORS;
    }
    const { data } = await apiClient.get<JadidMentor[]>('/mentors');
    return data;
  },

  async getMentorById(id: string): Promise<JadidMentor | undefined> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(200);
      return MOCK_MENTORS.find((m) => m.id === id);
    }
    const { data } = await apiClient.get<JadidMentor>(`/mentors/${id}`);
    return data;
  },
};
