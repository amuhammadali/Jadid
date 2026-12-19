import { Router } from 'express';
import { db, saveDb } from '../data/db';

export const quizRouter = Router();

quizRouter.get('/questions', (req, res) => {
  const difficulty = req.query.difficulty as
    | 'easy'
    | 'medium'
    | 'hard'
    | undefined;
  const list = difficulty
    ? db.quizQuestions.filter((q) => q.difficulty === difficulty)
    : db.quizQuestions;
  res.json(list);
});

quizRouter.post('/submit', (req, res) => {
  const { answers, difficulty } = req.body as {
    answers?: number[];
    difficulty?: 'easy' | 'medium' | 'hard';
  };
  if (!Array.isArray(answers)) {
    res.status(400).json({ message: 'Javoblar roʻyxati yuborilishi shart' });
    return;
  }

  const targetQuestions = difficulty
    ? db.quizQuestions.filter((q) => q.difficulty === difficulty)
    : db.quizQuestions;

  let score = 0;
  targetQuestions.forEach((q, idx) => {
    if (answers[idx] === q.correctIndex) {
      score += 1;
    }
  });

  const multiplier = difficulty === 'hard' ? 40 : difficulty === 'medium' ? 30 : 20;
  const total = targetQuestions.length;
  const percentage = Math.round((score / Math.max(1, total)) * 100);
  const earnedPoints = score * multiplier;
  const certificateIssued = percentage >= 80;
  let certificateId: string | undefined;

  if (certificateIssued) {
    certificateId = `cert-${Date.now()}`;
    const diffLabelLat =
      difficulty === 'hard'
        ? 'Qiyin bosqich'
        : difficulty === 'medium'
        ? 'Oʻrta bosqich'
        : 'Oson bosqich';
    const diffLabelCyr =
      difficulty === 'hard'
        ? 'Қийин босқич'
        : difficulty === 'medium'
        ? 'Ўрта босқич'
        : 'Осос босқич';

    db.certificates.unshift({
      id: certificateId,
      title: {
        uz_lat: `Jadid pedagogikasi attestatsiyasi (${diffLabelLat})`,
        uz_cyr: `Жадид педагогикаси аттестацияси (${diffLabelCyr})`,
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
