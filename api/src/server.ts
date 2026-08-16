import 'dotenv/config';

import { app } from './config/expressConfig';
import { errorMiddleware } from './middlewares/errorMiddleware';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET não definido nas variáveis de ambiente.');
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL não definido nas variáveis de ambiente.');
}

const port = Number(process.env.PORT) || 3333;

app.get('/health', (_request, response) => {
  return response.status(200).json({ status: 'ok' });
});

// Must be registered after all routes.
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});