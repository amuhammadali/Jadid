import { db } from '../data/db';

export interface RagResult {
  text: string;
  source: string;
  modernInterpretation: string;
  aiRecommendation: string;
}

export function retrieveAndSynthesize(
  mentorId: string,
  question: string,
  language: 'uz_lat' | 'uz_cyr'
): RagResult {
  const mentor = db.mentors.find((m) => m.id === mentorId) || db.mentors[0];
  const isCyr = language === 'uz_cyr';
  const qLower = question.toLowerCase();

  // Search matching knowledge item by keyword overlap (lightweight local RAG)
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

  const text = isCyr
    ? `Саволингиз («${question.slice(0, 75)}») юзасидан ${mentorName}нинг педагогик қарашларига таяниб шуни таъкидлаймиз: ${view} Ўқувчи қалбига меҳр, мантиқий савол ва амалий намуна орқали йўл топиш энг самарали усулдир.`
    : `Savolingiz («${question.slice(0, 75)}») yuzasidan ${mentorName}ning pedagogik qarashlariga tayanib shuni taʼkidlaymiz: ${view} Oʻquvchi qalbiga mehr, mantiqiy savol va amaliy namuna orqali yoʻl topish eng samarali usuldir.`;

  const source = isCyr
    ? `${mentorName} мероси ва «${workTitle}» (${matchedKnowledge.year}). Иқтибос: «${quote}»`
    : `${mentorName} merosi va «${workTitle}» (${matchedKnowledge.year}). Iqtibos: «${quote}»`;

  const modernInterpretation = isCyr
    ? `Замонавий таълимда бу тамойил фаол ўқитиш (active learning) ва ўқувчининг ички мотивациясини ошириш методикаси билан тўлиқ уйғунлашади.`
    : `Zamonaviy taʼlimda bu tamoyil faol oʻqitish (active learning) va oʻquvchining ichki motivatsiyasini oshirish metodikasi bilan toʻliq uygʻunlashadi.`;

  const aiRecommendation = isCyr
    ? `Дарснинг кириш қисмида мавзуга оид қисқа ҳаётий вазият тақдим этинг ва ўқувчиларни жуфтликда муҳокамага жалб қилинг.`
    : `Darsning kirish qismida mavzuga oid qisqa hayotiy vaziyat taqdim eting va oʻquvchilarni juftlikda muhokamaga jalb qiling.`;

  return {
    text,
    source,
    modernInterpretation,
    aiRecommendation,
  };
}
