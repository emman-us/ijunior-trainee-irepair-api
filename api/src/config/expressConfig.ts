import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { authRoutes } from '../domains/auth/auth.routes';

const app = express();

// Allows the React front end to send and receive authentication cookies.
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use('/auth', authRoutes);

export { app };