import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import logger from 'morgan';
import cookieParser from 'cookie-parser';
import db from './db/connection.js';
import routes from './routes/index.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// const corsOptions = {
//   origin: IS_PRODUCTION ? process.env.FRONTEND_URL : 'http://localhost:3001',
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   optionsSuccessStatus: 204
// };

// app.use(cors(corsOptions));

const corsOptions = {
  origin: ["http://localhost:3001", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

app.options('*', cors(corsOptions));
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginOpenerPolicy: { policy: "unsafe-none" },
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: false
}));
app.use(express.json());
app.use(cookieParser());
app.use(logger(IS_PRODUCTION ? 'combined' : 'dev'));

app.use('/api', routes);

interface HttpError extends Error {
  status?: number;
}

app.use((err: HttpError, req: Request, res: Response, next: NextFunction): void => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    message: IS_PRODUCTION ? 'Internal Server Error' : err.message,
    ...(IS_PRODUCTION ? {} : { error: err.stack })
  });
});

db.once('connected', () => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running in ${IS_PRODUCTION ? 'production' : 'development'} mode on port ${PORT}`);
  });
});
