import { GoogleGenAI } from '@google/genai';
import { db } from '../data/db';

export interface RagResult {
  text: string;
  source: string;
  modernInterpretation: string;
  aiRecommendation: string;
}

function buildLocalFallback(
  mentorId: string,
  question: string,
  language: 'uz_lat' | 'uz_cyr'
): RagResult {
  const mentor = db.mentors.find((m) => m.id === mentorId) || db.mentors[0];
  const isCyr = language === 'uz_cyr';
  const qLower = question.toLowerCase();

  const matchedKnowledge =
    db.knowledge.find((item) => {
      const hay = `${item.title.uz_lat} ${item.summary.uz_lat} ${item.content.uz_lat}`.toLowerCase();
      return qLower
        .split(/\s+/)
        .filter((w) => w.length > 3)
        .some((word) => hay.includes(word));
    }) || db.knowledge[0];

  const mentorName = isCyr ? mentor.name.uz_cyr : mentor.name.uz_lat;
  const quote = isCyr ? mentor.quote.uz_cyr : mentor.quote.uz_lat;
  const workTitle = isCyr
    ? matchedKnowledge.title.uz_cyr
    : matchedKnowledge.title.uz_lat;
  const view = isCyr
    ? mentor.pedagogicalViews[0].uz_cyr
    : mentor.pedagogicalViews[0].uz_lat;

  return {
    text: isCyr
      ? `Саволингиз («${question.slice(0, 75)}») юзасидан ${mentorName}нинг педагогик қарашларига таяниб шуни таъкидлаймиз: ${view} Ўқувчи қалбига меҳр, мантиқий савол ва амалий намуна орқали йўл топиш энг самарали усулдир.`
      : `Savolingiz («${question.slice(0, 75)}») yuzasidan ${mentorName}ning pedagogik qarashlariga tayanib shuni taʼkidlaymiz: ${view} Oʻquvchi qalbiga mehr, mantiqiy savol va amaliy namuna orqali yoʻl topish eng samarali usuldir.`,
    source: isCyr
      ? `${mentorName} мероси ва «${workTitle}» (${matchedKnowledge.year}). Иқтибос: «${quote}»`
      : `${mentorName} merosi va «${workTitle}» (${matchedKnowledge.year}). Iqtibos: «${quote}»`,
    modernInterpretation: isCyr
      ? `Замонавий таълимда бу тамойил фаол ўқитиш (active learning) ва ўқувчининг ички мотивациясини ошириш методикаси билан тўлиқ уйғунлашади.`
      : `Zamonaviy taʼlimda bu tamoyil faol oʻqitish (active learning) va oʻquvchining ichki motivatsiyasini oshirish metodikasi bilan toʻliq uygʻunlashadi.`,
    aiRecommendation: isCyr
      ? `Дарснинг кириш қисмида мавзуга оид қисқа ҳаётий вазият тақдим этинг ва ўқувчиларни жуфтликда муҳокамага жалб қилинг.`
      : `Darsning kirish qismida mavzuga oid qisqa hayotiy vaziyat taqdim eting va oʻquvchilarni juftlikda muhokamaga jalb qiling.`,
  };
}

export async function retrieveAndSynthesize(
  mentorId: string,
  question: string,
  language: 'uz_lat' | 'uz_cyr'
): Promise<RagResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return buildLocalFallback(mentorId, question, language);
  }

  const mentor = db.mentors.find((m) => m.id === mentorId) || db.mentors[0];
  const isCyr = language === 'uz_cyr';
  const mentorName = isCyr ? mentor.name.uz_cyr : mentor.name.uz_lat;
  const mentorBio = isCyr ? mentor.biography.uz_cyr : mentor.biography.uz_lat;
  const mentorQuote = isCyr ? mentor.quote.uz_cyr : mentor.quote.uz_lat;
  const mentorViews = mentor.pedagogicalViews
    .map((v) => (isCyr ? v.uz_cyr : v.uz_lat))
    .join(' ');

  const qLower = question.toLowerCase();
  const matchedKnowledge =
    db.knowledge.find((item) => {
      const hay = `${item.title.uz_lat} ${item.summary.uz_lat} ${item.content.uz_lat}`.toLowerCase();
      return qLower
        .split(/\s+/)
        .filter((w) => w.length > 3)
        .some((word) => hay.includes(word));
    }) || db.knowledge[0];

  const knowledgeContext = `${
    isCyr ? matchedKnowledge.title.uz_cyr : matchedKnowledge.title.uz_lat
  } (${matchedKnowledge.year}): ${
    isCyr ? matchedKnowledge.summary.uz_cyr : matchedKnowledge.summary.uz_lat
  }`;

  const langLabel = isCyr
    ? 'Oʻzbek kirill yozuvida (Ўзбек кирилл)'
    : 'Oʻzbek lotin yozuvida';

  const systemInstruction = `Sen «Tafakkur AI» platformasining intellektual pedagogik mentorisan. Hozir sen ${mentorName} siymosi va ilmiy-pedagogik merosi nomidan javob beryapsan.

QAT'IY CHEGARA (GUARDRAIL):
- Faqat jadid mutafakkirlari, pedagogika, ta'lim metodikasi, tarbiya, axloqiy hadislar va mumtoz axloq-falsafa manbalari (xususan Imom at-Termiziyning «Shamoili Muhammadiyya», Nosiriddin Tusiyning «Axloqi Nosiriy», Fitratning «Rahbari najot» va «Oila», Avloniyning «Turkiy guliston yoxud axloq», Forobiyning «Fozil odamlar shahri», Navoiyning «Mahbub ul-qulub», Koshifiyning «Axloqi muhsiniy», Yusuf Xos Hojibning «Qutadg'u bilig», Kaykovusning «Qobusnoma», Sa'diyning «Ma'rifat yog'dusi» hamda Abdulla Sherning «Axloqshunoslik» asarlari), sinf boshqaruvi, o'quvchi-o'qituvchi-ota-ona munosabatlari, ma'rifatparvarlik va milliy qadriyatlar doirasida javob ber.
- Agar foydalanuvchi mavzudan tashqari savol bersa (masalan: dasturlash, kriptovalyuta, siyosat, tibbiyot, o'yinlar, ob-havo, retseptlar va h.k.), hech qachon bu mavzuga kirishma. Buning o'rniga muloyim rad etib: "Kechirasiz, men faqat jadid mutafakkirlari merosi, tarbiya va zamonaviy pedagogika yo'nalishida yordam bera olaman" degin.
- Javobni FAQAT ${langLabel} yoz.
- Javobni quyidagi aniq JSON formatida qaytar (boshqa matn qo'shma):
{
  "text": "Asosiy tushunarli javob (3-5 jumla)",
  "source": "Aniq jadid asari yoki iqtibos manbasi",
  "modernInterpretation": "Zamonaviy pedagogikadagi talqini",
  "aiRecommendation": "O'qituvchi yoki o'quvchi uchun 1 ta amaliy tavsiya"
}`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Kontekst (Jadid merosi):
Mutafakkir: ${mentorName} (${mentor.years})
Biografiya: ${mentorBio}
Asosiy iqtibos: «${mentorQuote}»
Pedagogik qarashlari: ${mentorViews}
Bog'liq asar: ${knowledgeContext}

Foydalanuvchi savoli: ${question}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const raw = response.text?.trim();
    if (!raw) {
      return buildLocalFallback(mentorId, question, language);
    }

    const parsed = JSON.parse(raw) as Partial<RagResult>;
    if (!parsed.text) {
      return buildLocalFallback(mentorId, question, language);
    }

    return {
      text: parsed.text,
      source: parsed.source || `${mentorName} — «${mentorQuote}»`,
      modernInterpretation:
        parsed.modernInterpretation ||
        'Zamonaviy taʼlimda faol va shaxsga yoʻnaltirilgan yondashuv bilan uygʻun.',
      aiRecommendation:
        parsed.aiRecommendation ||
        'Darsda hayotiy misol va ochiq savollar orqali oʻquvchilar faolligini oshiring.',
    };
  } catch (err) {
    console.warn('[Tafakkur AI Gemini fallback]:', (err as Error).message);
    return buildLocalFallback(mentorId, question, language);
  }
}
