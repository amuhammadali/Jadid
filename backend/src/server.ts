import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { authRateLimit, securityHeaders } from './middleware/auth';
import { authRouter } from './routes/auth.routes';
import { chatRouter } from './routes/chat.routes';
import { communityRouter } from './routes/community.routes';
import { expansionRouter } from './routes/expansion.routes';
import { mentorsRouter } from './routes/mentors.routes';
import { modulesRouter } from './routes/modules.routes';
import { quizRouter } from './routes/quiz.routes';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(securityHeaders);
app.use(express.json({ limit: '1mb' }));

app.get('/v1/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'jadid-ai-backend',
    timestamp: new Date().toISOString(),
  });
});

app.use('/v1/auth', authRateLimit, authRouter);
app.use('/v1/mentors', mentorsRouter);
app.use('/v1/chat', chatRouter);
app.use('/v1/quiz', quizRouter);
app.use('/v1/community', communityRouter);
app.use('/v1', expansionRouter);
app.use('/v1', modulesRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[JADID AI Backend Error]:', err.message);
  res.status(500).json({ message: 'Serverda kutilmagan xatolik yuz berdi' });
});

app.listen(PORT, () => {
  console.log(`JADID AI Backend running at http://localhost:${PORT}/v1`);
});
