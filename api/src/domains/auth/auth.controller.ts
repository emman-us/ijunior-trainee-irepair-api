import type { Request, Response } from 'express';
import { AuthService } from './auth.service';

const authService = new AuthService();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
  maxAge: 60 * 60 * 1000,
} as const;

export class AuthController {
  async register(request: Request, response: Response) {
    const { email, senha } = request.body;

    const usuario = await authService.register(email, senha);

    return response.status(201).json(usuario);
  }

  async login(request: Request, response: Response) {
    const { email, senha } = request.body;

    const { token, usuario } = await authService.login(email, senha);

    // The browser stores the JWT but JavaScript cannot read it.
    response.cookie('token', token, cookieOptions);

    return response.status(200).json({ usuario });
  }

  logout(_request: Request, response: Response) {
    response.clearCookie('token', {
      httpOnly: true,
      secure: cookieOptions.secure,
      sameSite: cookieOptions.sameSite,
    });

    return response
      .status(200)
      .json({ message: 'Logout realizado com sucesso.' });
  }

  me(request: Request, response: Response) {
    return response.status(200).json({ usuario: request.user });
  }
}