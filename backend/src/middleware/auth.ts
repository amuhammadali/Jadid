import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const DEV_FALLBACK_SECRET = 'jadid-ai-dev-jwt-secret-key';

function getJwtSecret(): string {
  return process.env.JWT_SECRET || DEV_FALLBACK_SECRET;
}

export interface AuthPayload {
  userId: string;
  email: string;
  roleType: 'teacher' | 'student';
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' });
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as AuthPayload;
  } catch {
    return null;
  }
}

export interface AuthenticatedRequest extends Request {
  auth?: AuthPayload;
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Avtorizatsiya talab qilinadi' });
    return;
  }
  const token = header.slice(7);
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ message: 'Token yaroqsiz yoki muddati tugagan' });
    return;
  }
  req.auth = payload;
  next();
}

export function securityHeaders(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
}

const authHits = new Map<string, { count: number; resetAt: number }>();

export function authRateLimit(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const record = authHits.get(ip);

  if (!record || now > record.resetAt) {
    authHits.set(ip, { count: 1, resetAt: now + 60_000 });
    next();
    return;
  }

  if (record.count >= 25) {
    res.status(429).json({
      message: 'Juda koʻp urinish. Iltimos, bir daqiqadan soʻng qayta urinib koʻring.',
    });
    return;
  }

  record.count += 1;
  next();
}
