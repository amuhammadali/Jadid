import { Router } from 'express';
import { db } from '../data/db';

export const mentorsRouter = Router();

mentorsRouter.get('/', (_req, res) => {
  res.json(db.mentors);
});

mentorsRouter.get('/:id', (req, res) => {
  const mentor = db.mentors.find((m) => m.id === req.params.id);
  if (!mentor) {
    res.status(404).json({ message: 'Mentor topilmadi' });
    return;
  }
  res.json(mentor);
});
