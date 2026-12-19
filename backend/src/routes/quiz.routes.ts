import { Router } from 'express';
import { db, saveDb } from '../data/db';

export const quizRouter = Router();

quizRouter.get('/questions', (_req, res) => {
  res.json(db.quizQuestions);
});

quizRouter.post('/submit', (req, res) => {
  const { answers } = req.body as { answers?: number[] };
  if (!Array.isArray(answers)) {
    res.status(400).json({ message: 'Javoblar roʻyxati yuborilishi shart' });
    return;
  }

  let score = 0;
  db.quizQuestions.forEach((q, idx) => {
    if (answers[idx] === q.correctIndex) {
      score += 1;
    }
  });

  const total = db.quizQuestions.length;
  const percentage = Math.round((score / Math.max(1, total)) * 100);
  const earnedPoints = score * 30;
  const certificateIssued = percentage >= 80;
  let certificateId: string | undefined;

  if (certificateIssued) {
    certificateId = `cert-${Date.now()}`;
    db.certificates.unshift({
      id: certificateId,
      title: {
        uz_lat: 'Jadid pedagogikasi attestatsiyasi',
        uz_cyr: 'Жадид педагогикаси аттестацияси',
      },
      issuedAt: new Date().toISOString().split('T')[0],
      score: percentage,
      verificationCode: `JADID-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    saveDb();
  }

  res.json({
    score,
    total,
    percentage,
    earnedPoints,
    certificateIssued,
    certificateId,
  });
});
