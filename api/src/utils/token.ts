import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';

interface TokenPayload {
  id: number;
  email: string;
  iat?: number;
  exp?: number;
}

export function generateToken(
  payload: Pick<TokenPayload, 'id' | 'email'>,
): string {
  const expiresIn = process.env.JWT_EXPIRES_IN as SignOptions['expiresIn'];

  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn,
  });
}

export function verifyToken(token: string): TokenPayload {
  // Throws an exception if the signature is invalid or the token has expired.
  return jwt.verify(token, process.env.JWT_SECRET) as TokenPayload;
}