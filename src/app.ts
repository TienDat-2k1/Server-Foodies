import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';

import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';

import { checkDatabase } from './config/database';

const app = express();

const API_PREFIX = process.env.API_PREFIX || '/api/v1';

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  }),
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(pinoHttp());

app.get('/', (_req, res) => {
  res.json({
    success: true,
    application: 'FOODIE API',
    version: '1.0.0',
  });
});

app.get(`${API_PREFIX}/health`, (_req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    database: checkDatabase(),
    timestamp: new Date().toISOString(),
  });
});

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy API',
  });
});

app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  res.status(500).json({
    success: false,
    message: 'Lỗi hệ thống',
  });
});

export default app;
