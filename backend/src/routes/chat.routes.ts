import { Router } from 'express';
import { db } from '../data/db';

export const chatRouter = Router();

chatRouter.post('/ask', (req, res) => {
  const { mentorId, question, language } = req.body as {
    mentorId?: string;
    question?: string;
    language?: 'uz_lat' | 'uz_cyr';
  };

  if (!question?.trim()) {
    res.status(400).json({ message: 'Savol matni boʻsh boʻlishi mumkin emas' });
    return;
  }

  const mentor =
    db.mentors.find((m) => m.id === mentorId) || db.mentors[0];
  const isCyr = language === 'uz_cyr';
  const mentorName = isCyr ? mentor.name.uz_cyr : mentor.name.uz_lat;
  const quote = isCyr ? mentor.quote.uz_cyr : mentor.quote.uz_lat;
  const firstWork = isCyr ? mentor.works[0].uz_cyr : mentor.works[0].uz_lat;

  const text = isCyr
    ? `Саволингиз («${question.slice(0, 80)}») юзасидан ${mentorName}нинг илмий-педагогик меросига таяниб шуни таъкидлаймиз: ўқувчи қалбига меҳр, мантиқий савол ва амалий намуна орқали йўл топиш энг самарали усулдир.`
    : `Savolingiz («${question.slice(0, 80)}») yuzasidan ${mentorName}ning ilmiy-pedagogik merosiga tayanib shuni taʼkidlaymiz: oʻquvchi qalbiga mehr, mantiqiy savol va amaliy namuna orqali yoʻl topish eng samarali usuldir.`;

  const structured = {
    source: isCyr
      ? `${mentorName} — «${firstWork}». Иқтибос: «${quote}»`
      : `${mentorName} — «${firstWork}». Iqtibos: «${quote}»`,
    modernInterpretation: isCyr
      ? `Замонавий таълимда бу тамойил фаол ўқитиш (active learning) ва ўқувчининг ички мотивациясини ошириш методикаси билан уйғунлашади.`
      : `Zamonaviy taʼlimda bu tamoyil faol oʻqitish (active learning) va oʻquvchining ichki motivatsiyasini oshirish metodikasi bilan uygʻunlashadi.`,
    aiRecommendation: isCyr
      ? `Дарснинг кириш қисмида мавзуга оид қисқа ҳаётий вазият тақдим этинг ва ўқувчиларни жуфтликда муҳокамага жалб қилинг.`
      : `Darsning kirish qismida mavzuga oid qisqa hayotiy vaziyat taqdim eting va oʻquvchilarni juftlikda muhokamaga jalb qiling.`,
  };

  const responseMessage = {
    id: `msg-${Date.now()}`,
    sender: 'ai' as const,
    mentorId: mentor.id,
    text,
    timestamp: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    structured,
  };

  db.chatHistory.unshift({
    id: responseMessage.id,
    userId: 'usr-1',
    mentorId: mentor.id,
    question,
    answer: text,
    createdAt: new Date().toISOString(),
  });

  res.json(responseMessage);
});

chatRouter.get('/history', (_req, res) => {
  res.json(db.chatHistory.slice(0, 30));
});
