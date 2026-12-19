import { Router } from 'express';
import { db } from '../data/db';

export const expansionRouter = Router();

expansionRouter.post('/method/review', (req, res) => {
  const { title, subject, content } = req.body as {
    title?: string;
    subject?: string;
    content?: string;
  };

  if (!content?.trim()) {
    res.status(400).json({ message: 'Dars konspekti matnini kiriting' });
    return;
  }

  const text = content.toLowerCase();
  let score = 68;
  const strengths: string[] = [];
  const improvements: string[] = [];

  if (text.includes('savol') || text.includes('munozara')) {
    score += 10;
    strengths.push('Oʻquvchilarni faol savol-javob va munozaraga jalb etish koʻzda tutilgan.');
  } else {
    improvements.push('Darsga kamida 5 daqiqalik ochiq munozara yoki muammoli savol qoʻshing (Fitrat metodi).');
  }

  if (text.includes('guruh') || text.includes('jamoa') || text.includes('loyiha')) {
    score += 10;
    strengths.push('Jamoaviy hamkorlik va amaliy mashgʻulot elementlari mavjud.');
  } else {
    improvements.push('Kichik guruhlarda ishlash topshirigʻini qoʻshish tavsiya etiladi.');
  }

  if (text.includes('axloq') || text.includes('tarbiya') || text.includes('hayot')) {
    score += 8;
    strengths.push('Mavzu hayotiy misollar va tarbiyaviy maqsad bilan bogʻlangan (Avloniy tamoyili).');
  } else {
    improvements.push('Mavzuni real hayotiy vaziyat va maʼnaviy qadriyatlar bilan bogʻlang.');
  }

  if (strengths.length === 0) {
    strengths.push(`${subject || 'Fan'} boʻyicha tizimli reja tuzilgan.`);
  }

  res.json({
    overallScore: Math.min(98, score),
    jadidAlignment:
      `«${title?.trim() || 'Dars rejasi'}» Abdulla Avloniy va Munavvarqori pedagogik mezonlari asosida tahlil qilindi.`,
    strengths,
    improvements,
    suggestedMentorId: 'avloniy',
  });
});

expansionRouter.get('/gamification/leaderboard', (_req, res) => {
  res.json(db.leaderboard);
});

expansionRouter.get('/gamification/certificates', (_req, res) => {
  res.json(db.certificates);
});
