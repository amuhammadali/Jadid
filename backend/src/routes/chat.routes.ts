import { Router } from 'express';
import { db, saveDb } from '../data/db';
import { retrieveAndSynthesize } from '../services/ragService';

export const chatRouter = Router();

chatRouter.post('/ask', async (req, res) => {
  const { mentorId, question, language } = req.body as {
    mentorId?: string;
    question?: string;
    language?: 'uz_lat' | 'uz_cyr';
  };

  if (!question?.trim()) {
    res.status(400).json({ message: 'Savol matni boʻsh boʻlishi mumkin emas' });
    return;
  }

  const rag = await retrieveAndSynthesize(
    mentorId || 'avloniy',
    question.trim(),
    language || 'uz_lat'
  );

  const responseMessage = {
    id: `msg-${Date.now()}`,
    sender: 'ai' as const,
    mentorId: mentorId || 'avloniy',
    text: rag.text,
    timestamp: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    structured: {
      source: rag.source,
      modernInterpretation: rag.modernInterpretation,
      aiRecommendation: rag.aiRecommendation,
    },
  };

  db.chatHistory.unshift({
    id: responseMessage.id,
    userId: 'usr-1',
    mentorId: mentorId || 'avloniy',
    question: question.trim(),
    answer: rag.text,
    createdAt: new Date().toISOString(),
  });
  saveDb();

  res.json(responseMessage);
});

chatRouter.get('/history', (_req, res) => {
  res.json(db.chatHistory.slice(0, 30));
});
