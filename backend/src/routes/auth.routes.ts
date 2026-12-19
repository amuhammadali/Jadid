import { Router } from 'express';
import { db, hashPassword, saveDb, verifyPassword } from '../data/db';
import { AuthenticatedRequest, requireAuth, signToken } from '../middleware/auth';

export const authRouter = Router();

function sanitizeUser(u: (typeof db.users)[number]) {
  const { passwordHash: _, ...safe } = u;
  return {
    ...safe,
    roleType: safe.roleType || 'teacher',
  };
}

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email?.trim() || !password?.trim()) {
    res.status(400).json({ message: 'Email va parol talab qilinadi' });
    return;
  }

  const normalized = email.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === normalized);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ message: 'Email yoki parol notoʻgʻri' });
    return;
  }

  const roleType = user.roleType || 'teacher';
  const token = signToken({ userId: user.id, email: user.email, roleType });
  res.json({ user: sanitizeUser(user), token });
});

authRouter.post('/register', (req, res) => {
  const { fullName, email, password, roleType } = req.body as {
    fullName?: string;
    email?: string;
    password?: string;
    roleType?: 'teacher' | 'student';
  };

  if (!fullName?.trim() || !email?.trim() || !password?.trim()) {
    res.status(400).json({ message: 'Barcha majburiy maydonlarni toʻldiring' });
    return;
  }

  if (password.trim().length < 6) {
    res
      .status(400)
      .json({ message: 'Parol kamida 6 ta belgidan iborat boʻlishi kerak' });
    return;
  }

  const normalizedRoleType: 'teacher' | 'student' =
    roleType === 'student' ? 'student' : 'teacher';
  const roleLabel =
    normalizedRoleType === 'student' ? 'Oʻquvchi' : 'Oʻqituvchi';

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
    role: roleLabel,
    roleType: normalizedRoleType,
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
  saveDb();

  const token = signToken({
    userId: newUser.id,
    email: newUser.email,
    roleType: normalizedRoleType,
  });
  res.status(201).json({ user: sanitizeUser(newUser), token });
});

authRouter.post('/forgot-password', (req, res) => {
  const { email } = req.body as { email?: string };
  if (!email?.trim()) {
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
