import { Router } from 'express';
import { db, saveDb } from '../data/db';

export const communityRouter = Router();

communityRouter.get('/posts', (_req, res) => {
  res.json(db.posts);
});

communityRouter.post('/posts', (req, res) => {
  const { authorName, authorRole, subject, title, content } = req.body as {
    authorName?: string;
    authorRole?: string;
    subject?: string;
    title?: string;
    content?: string;
  };

  if (!title?.trim() || !content?.trim()) {
    res.status(400).json({ message: 'Sarlavha va matn kiritilishi shart' });
    return;
  }

  const name = authorName?.trim() || 'Ustoz';
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const newPost = {
    id: `post-${Date.now()}`,
    authorName: name,
    authorRole: authorRole?.trim() || 'Pedagog',
    authorInitials: initials || 'JA',
    subject: subject?.trim() || 'Umumiy',
    title: title.trim(),
    content: content.trim(),
    likes: 1,
    createdAt: 'Hozirgina',
  };

  db.posts.unshift(newPost);
  saveDb();
  res.status(201).json(newPost);
});

communityRouter.post('/posts/:id/like', (req, res) => {
  const post = db.posts.find((p) => p.id === req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post topilmadi' });
    return;
  }
  post.likes += 1;
  saveDb();
  res.json(post);
});
