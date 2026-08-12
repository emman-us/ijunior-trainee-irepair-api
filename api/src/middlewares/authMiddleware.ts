import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../utils/token';

export function authMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  const token = request.cookies?.token;

  if (!token) {
    response.status(401).json({ error: 'Token não fornecido.' });
    return;
  }

  try {
    const payload = verifyToken(token);

    // Makes the authenticated user's identity available to later handlers.
    request.user = {
      id: payload.id,
      email: payload.email,
    };

    next();
  } catch {
    response.status(401).json({ error: 'Token inválido ou expirado.' });
  }
}