import { Router } from 'express';
import { db } from '../data/db';

export const modulesRouter = Router();

modulesRouter.get('/knowledge', (_req, res) => {
  res.json(db.knowledge);
});

modulesRouter.get('/simulator/cases', (_req, res) => {
  res.json(db.simulatorCases);
});

modulesRouter.get('/conflict/cases', (_req, res) => {
  res.json(db.conflictCases);
});

modulesRouter.get('/values', (_req, res) => {
  res.json(db.values);
});

modulesRouter.post('/method/generate', (req, res) => {
  const { subject, grade, topic, goal, durationMinutes } = req.body as {
    subject?: string;
    grade?: string;
    topic?: string;
    goal?: string;
    durationMinutes?: number;
  };

  if (!topic?.trim()) {
    res.status(400).json({ message: 'Mavzu kiritilishi shart' });
    return;
  }

  const total = Math.max(25, Number(durationMinutes) || 45);
  const introMin = Math.round(total * 0.15);
  const coreMin = Math.round(total * 0.45);
  const practiceMin = Math.round(total * 0.25);
  const wrapMin = Math.max(3, total - introMin - coreMin - practiceMin);

  res.json({
    id: `plan-${Date.now()}`,
    title: `${topic.trim()} — Jadidona metodik dars rejasi`,
    subject: subject || 'Ona tili',
    grade: grade || '7-sinf',
    durationMinutes: total,
    jadidPrinciple:
      'Abdulla Avloniyning «Fikr va axloq tarbiyasi uygʻunligi» hamda Munavvarqorining «Hayotiy misollar» metodi asosida.',
    stages: [
      {
        name: '1. Tafakkur uygʻotish (Motivatsiya)',
        minutes: introMin,
        description: `«${topic.trim()}» mavzusiga oid muammoli savol yoki jadidlar hikmati bilan darsni ochish.`,
        teacherAction:
          'Oʻquvchilarga 2 daqiqa oʻylash va juftlikda fikr almashish imkonini bering.',
      },
      {
        name: '2. Asosiy tushunchalar tahlili',
        minutes: coreMin,
        description: `Maqsad: ${goal || 'Mavzuni chuqur oʻzlashtirish'}. Mavzuni tizimli va koʻrgazmali tushuntirish.`,
        teacherAction:
          'Quruq maʼruza oʻrniga savol-javob va klaster tuzish usulidan foydalaning.',
      },
      {
        name: '3. Amaliy va jamoaviy topshiriq',
        minutes: practiceMin,
        description:
          'Kichik guruhlarda real hayotiy vaziyat yoki ijodiy mashq bajarish.',
        teacherAction:
          'Har bir guruh faoliyatini kuzating va yoʻnaltiruvchi savollar bering.',
      },
      {
        name: '4. Xulosa va refleksiya',
        minutes: wrapMin,
        description:
          'Oʻquvchilarning darsdan olgan asosiy xulosalarini umumlashtirish.',
        teacherAction:
          '«Bugun men nima oʻrgandim?» tamoyili boʻyicha tezkor fikr oling.',
      },
    ],
    assessment:
      'Shakllantiruvchi (formativ) baholash: faollik, dalillash va jamoada ishlash mezonlari asosida.',
    homework: `«${topic.trim()}» mavzusi boʻyicha 3 ta amaliy xulosa yozib kelish.`,
  });
});
