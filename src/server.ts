import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import logger from 'morgan';
import cookieParser from 'cookie-parser';
import { connectDB } from './db/connection.js';
import routes from './routes/index.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

app.use(helmet());

const allowedDevOrigins = [
  'http://localhost:5173',
  'http://192.168.1.91:5173'
];

const corsOptions = {
  origin: IS_PRODUCTION ? process.env.FRONTEND_URL : allowedDevOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', "PATCH", 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use(logger(IS_PRODUCTION ? 'combined' : 'dev'));

app.use('/api', routes);


const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
    });
  } catch (error) {
    process.exit(1);
  }
};

startServer();