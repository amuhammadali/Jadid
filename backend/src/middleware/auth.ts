import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';

const DEV_SECRET = 'jadid-ai-local-dev-secret';

function getSecret(): string {
  return process.env.JWT_SECRET || DEV_SECRET;
}

export interface AuthPayload {
  userId: string;
  email: string;
  iat: number;
}

export function signToken(payload: Omit<AuthPayload, 'iat'>): string {
  const fullPayload: AuthPayload = { ...payload, iat: Date.now() };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyToken(token: string): AuthPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto
    .createHmac('sha256', getSecret())
    .update(encoded)
    .digest('base64url');
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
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
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  const token = header.slice(7);
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ message: 'Invalid token' });
    return;
  }
  req.auth = payload;
  next();
}
