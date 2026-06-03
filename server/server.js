import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.js';
import activityRouter from './routes/activity.js';

const app = express();
const PORT = process.env.API_PORT || 4000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
  if (!process.env.FRONTEND_ORIGIN) {
    throw new Error('Production requires FRONTEND_ORIGIN environment variable.');
  }
}

// Security headers
app.use(helmet());

// Basic rate limiter for API
const apiLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000), // 15 minutes
  max: Number(process.env.RATE_LIMIT_MAX || 200), // limit each IP
});
app.use('/api/', apiLimiter);

app.use(cors({ origin: FRONTEND_ORIGIN, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/admin', activityRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`SANOP backend listening on http://localhost:${PORT}`);
});
