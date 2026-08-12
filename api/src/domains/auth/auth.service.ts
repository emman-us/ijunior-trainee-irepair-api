import bcrypt from 'bcrypt';
import { prisma } from '../../config/prismaClient';
import { AppError } from '../../utils/AppError';
import { generateToken } from '../../utils/token';

const SALT_ROUNDS = 10;

export class AuthService {
  async register(email: string, senha: string) {
    this.validateCredentials(email, senha);

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new AppError('Email já cadastrado.', 409);
    }

    // Stores only the irreversible password hash.
    const passwordHash = await bcrypt.hash(senha, SALT_ROUNDS);

    return prisma.user.create({
      data: {
        email: normalizedEmail,
        password_hash: passwordHash,
      },
      select: {
        id: true,
        email: true,
      },
    });
  }

  async login(email: string, senha: string) {
    this.validateCredentials(email, senha);

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    // Uses the same message for an unknown email and an incorrect password.
    if (!user) {
      throw new AppError('Credenciais inválidas.', 401);
    }

    const passwordIsCorrect = await bcrypt.compare(
      senha,
      user.password_hash,
    );

    if (!passwordIsCorrect) {
      throw new AppError('Credenciais inválidas.', 401);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      token,
      usuario: {
        id: user.id,
        email: user.email,
      },
    };
  }

  private validateCredentials(email: string, senha: string): void {
    if (
      typeof email !== 'string' ||
      !email.trim() ||
      typeof senha !== 'string' ||
      senha.length < 6
    ) {
      throw new AppError(
        'Informe um email e uma senha com pelo menos 6 caracteres.',
        400,
      );
    }
  }
}