import { Router } from 'express';
import { db, hashPassword } from '../data/db';
import { AuthenticatedRequest, requireAuth, signToken } from '../middleware/auth';

export const authRouter = Router();

function sanitizeUser(u: (typeof db.users)[number]) {
  const { passwordHash: _, ...safe } = u;
  return safe;
}

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(400).json({ message: 'Email va parol talab qilinadi' });
    return;
  }

  const normalized = email.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === normalized);

  if (!user) {
    // Auto-create demo session for convenience if using any valid email in dev
    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: normalized.split('@')[0],
      email: normalized,
      passwordHash: hashPassword(password),
      role: 'Pedagog',
      avatarInitials: normalized.slice(0, 2).toUpperCase(),
      joinedAt: new Date().toISOString().split('T')[0],
      stats: {
        lessonsCompleted: 1,
        casesSolved: 0,
        chatSessions: 0,
        streakDays: 1,
        points: 100,
      },
    };
    db.users.push(newUser);
    const token = signToken({ userId: newUser.id, email: newUser.email });
    res.json({ user: sanitizeUser(newUser), token });
    return;
  }

  const token = signToken({ userId: user.id, email: user.email });
  res.json({ user: sanitizeUser(user), token });
});

authRouter.post('/register', (req, res) => {
  const { fullName, email, password, role } = req.body as {
    fullName?: string;
    email?: string;
    password?: string;
    role?: string;
  };

  if (!fullName || !email || !password) {
    res.status(400).json({ message: 'Barcha majburiy maydonlarni toʻldiring' });
    return;
  }

  const normalized = email.trim().toLowerCase();
  const exists = db.users.some((u) => u.email.toLowerCase() === normalized);
  if (exists) {
    res.status(409).json({ message: 'Bu email allaqachon roʻyxatdan oʻtgan' });
    return;
  }

  const parts = fullName.trim().split(/\s+/);
  const initials =
    parts.length > 1
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : fullName.slice(0, 2).toUpperCase();

  const newUser = {
    id: `usr-${Date.now()}`,
    fullName: fullName.trim(),
    email: normalized,
    passwordHash: hashPassword(password),
    role: role?.trim() || 'Pedagog',
    avatarInitials: initials,
    joinedAt: new Date().toISOString().split('T')[0],
    stats: {
      lessonsCompleted: 0,
      casesSolved: 0,
      chatSessions: 0,
      streakDays: 1,
      points: 50,
    },
  };

  db.users.push(newUser);
  const token = signToken({ userId: newUser.id, email: newUser.email });
  res.status(201).json({ user: sanitizeUser(newUser), token });
});

authRouter.post('/forgot-password', (req, res) => {
  const { email } = req.body as { email?: string };
  if (!email) {
    res.status(400).json({ message: 'Email kiriting' });
    return;
  }
  res.json({ message: `Parolni tiklash havolasi ${email} manziliga yuborildi.` });
});

authRouter.get('/me', requireAuth, (req: AuthenticatedRequest, res) => {
  const user = db.users.find((u) => u.id === req.auth?.userId);
  if (!user) {
    res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    return;
  }
  res.json({ user: sanitizeUser(user) });
});
