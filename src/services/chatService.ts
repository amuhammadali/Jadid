import { AppLanguage, ChatMessage } from '../types';
import { apiClient } from './api';
import { MOCK_MENTORS } from './mockData';

export interface AskMentorPayload {
  mentorId: string;
  question: string;
  language: AppLanguage;
}

const ON_TOPIC_KEYWORDS = [
  'jadid',
  'avloniy',
  'fitrat',
  'behbudiy',
  'munavvar',
  'ibrat',
  'qodiriy',
  'cholpon',
  'choʻlpon',
  'hamza',
  'ayniy',
  'zohiriy',
  'usmon',
  'pedagog',
  'tarbiya',
  'taʼlim',
  'talim',
  'maktab',
  'dars',
  'sinf',
  'oqituvchi',
  'oʻqituvchi',
  'oquvchi',
  'oʻquvchi',
  'ustoz',
  'shogird',
  'muallim',
  'kitob',
  'mutolaa',
  'ilm',
  'maʼrifat',
  'marifat',
  'axloq',
  'odob',
  'intizom',
  'oila',
  'ota-ona',
  'vatan',
  'halol',
  'adolat',
  'masʼuliyat',
  'masuliyat',
  'metod',
  'konflikt',
  'nizo',
  'baho',
  'savod',
  'imlo',
  'til',
  'adabiyot',
  'tarix',
  'гул',
  'тарбия',
  'мактаб',
  'дарс',
  'ўқитувчи',
  'ўқувчи',
  'устоз',
  'муаллим',
  'китоб',
  'илм',
  'маърифат',
  'ахлоқ',
  'одоб',
  'интизом',
  'оила',
  'жадид',
];

function localAskFallback(payload: AskMentorPayload): ChatMessage {
  const mentor =
    MOCK_MENTORS.find((m) => m.id === payload.mentorId) || MOCK_MENTORS[0];
  const isCyr = payload.language === 'uz_cyr';
  const mentorName = isCyr ? mentor.name.uz_cyr : mentor.name.uz_lat;
  const quote = isCyr ? mentor.quote.uz_cyr : mentor.quote.uz_lat;
  const firstWork = isCyr ? mentor.works[0].uz_cyr : mentor.works[0].uz_lat;
  const view = isCyr
    ? mentor.pedagogicalViews[0].uz_cyr
    : mentor.pedagogicalViews[0].uz_lat;

  const qLower = payload.question.toLowerCase();
  const isOnTopic = ON_TOPIC_KEYWORDS.some((kw) => qLower.includes(kw));

  if (!isOnTopic) {
    return {
      id: `msg-${Date.now()}`,
      sender: 'ai',
      mentorId: mentor.id,
      text: isCyr
        ? 'Кечирасиз, мен фақат жадид мутафаккирлари мероси, тарбия ва замонавий педагогика йўналишида ёрдам бера оламан.'
        : 'Kechirasiz, men faqat jadid mutafakkirlari merosi, tarbiya va zamonaviy pedagogika yoʻnalishida yordam bera olaman.',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  }

  return {
    id: `msg-${Date.now()}`,
    sender: 'ai',
    mentorId: mentor.id,
    text: isCyr
      ? `${mentorName} қарашларига кўра: ${view}`
      : `${mentorName} qarashlariga koʻra: ${view}`,
    timestamp: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    structured: {
      source: isCyr
        ? `${mentorName} — «${firstWork}». Иқтибос: «${quote}»`
        : `${mentorName} — «${firstWork}». Iqtibos: «${quote}»`,
      modernInterpretation: isCyr
        ? `Замонавий педагогикада бу ёндашув ўқувчига йўналтирилган таълим ва танқидий тафаккурни ривожлантириш тамойилига мос келади.`
        : `Zamonaviy pedagogikada bu yondashuv oʻquvchiga yoʻnaltirilgan taʼlim va tanqidiy tafakkurni rivojlantirish tamoyiliga mos keladi.`,
      aiRecommendation: isCyr
        ? `Дарсингизда мавзуни ҳаётий мисол ва 5 дақиқалик мунозара билан бошланг.`
        : `Darsingizda mavzuni hayotiy misol va 5 daqiqalik munozara bilan boshlang.`,
    },
  };
}

export const chatService = {
  async askMentor(payload: AskMentorPayload): Promise<ChatMessage> {
    try {
      const { data } = await apiClient.post<ChatMessage>(
        '/chat/ask',
        payload,
        { timeout: 12000 }
      );
      return data;
    } catch {
      return localAskFallback(payload);
    }
  },
};
