import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { authRoutes } from '../domains/auth/auth.routes';
import { clientsRoutes } from '../domains/clients/clients.routes';
import { serviceOrdersRoutes } from '../domains/service-orders/service-orders.routes';

const app = express();

app.use(
  cors({
    // Permite requisições tanto do Vite em desenvolvimento quanto do front-end servido pelo Docker
    origin: ['http://localhost:5173', 'http://localhost:8080'],
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/clients', clientsRoutes);
app.use('/service-orders', serviceOrdersRoutes);

export { app };
