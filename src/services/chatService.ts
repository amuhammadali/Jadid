import { AppLanguage, ChatMessage } from '../types';
import { apiClient, simulateNetworkDelay, USE_MOCK_API } from './api';
import { MOCK_MENTORS } from './mockData';

export interface AskMentorPayload {
  mentorId: string;
  question: string;
  language: AppLanguage;
}

export const chatService = {
  async askMentor(payload: AskMentorPayload): Promise<ChatMessage> {
    if (USE_MOCK_API) {
      await simulateNetworkDelay(850);
      const mentor =
        MOCK_MENTORS.find((m) => m.id === payload.mentorId) || MOCK_MENTORS[0];
      const isCyr = payload.language === 'uz_cyr';
      const mentorName = isCyr ? mentor.name.uz_cyr : mentor.name.uz_lat;
      const quote = isCyr ? mentor.quote.uz_cyr : mentor.quote.uz_lat;
      const firstWork = isCyr
        ? mentor.works[0].uz_cyr
        : mentor.works[0].uz_lat;

      const text = isCyr
        ? `Саволингиз («${payload.question.slice(0, 60)}») юзасидан ${mentorName}нинг педагогик қарашларига таяниб шуни айтиш мумкин: таълимда мажбурлаш эмас, балки қизиқиш уйғотиш ва ахлоқий намуна кўрсатиш энг юқори натижа беради.`
        : `Savolingiz («${payload.question.slice(0, 60)}») yuzasidan ${mentorName}ning pedagogik qarashlariga tayanib shuni aytish mumkin: taʼlimda majburlash emas, balki qiziqish uygʻotish va axloqiy namuna koʻrsatish eng yuqori natija beradi.`;

      const source = isCyr
        ? `${mentorName} — «${firstWork}» асари. Иқтибос: «${quote}»`
        : `${mentorName} — «${firstWork}» asari. Iqtibos: «${quote}»`;

      const modernInterpretation = isCyr
        ? `Замонавий педагогикада бу ёндашув ўқувчига йўналтирилган (student-centered) таълим ва эмоционал интеллектни ривожлантириш тамойилига тўлиқ мос келади.`
        : `Zamonaviy pedagogikada bu yondashuv oʻquvchiga yoʻnaltirilgan (student-centered) taʼlim va emotsional intellektni rivojlantirish tamoyiliga toʻliq mos keladi.`;

      const aiRecommendation = isCyr
        ? `Эртанги дарсингизда 5 дақиқалик мунозара ёки ҳаётий мисол билан бошланг ва ўқувчиларнинг мустақил фикрини рағбатлантиринг.`
        : `Ertangi darsingizda 5 daqiqalik munozara yoki hayotiy misol bilan boshlang va oʻquvchilarning mustaqil fikrini ragʻbatlantiring.`;

      return {
        id: `msg-${Date.now()}`,
        sender: 'ai',
        mentorId: mentor.id,
        text,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        structured: {
          source,
          modernInterpretation,
          aiRecommendation,
        },
      };
    }

    const { data } = await apiClient.post<ChatMessage>('/chat/ask', payload);
    return data;
  },
};
