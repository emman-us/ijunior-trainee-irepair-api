import { prisma } from '../../config/prismaClient';
import { AppError } from '../../utils/AppError';

interface CreateClientData {
  name: string;
  phone: string;
  email: string;
}

interface UpdateClientData {
  name?: string;
  phone?: string;
  email?: string;
}

export class ClientsService {
  async getAll() {
    return prisma.client.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async getById(id: number) {
    const client = await prisma.client.findUnique({
      where: { id },
    });

    if (!client) {
      throw new AppError('Cliente não encontrado.', 404);
    }

    return client;
  }

  async create(data: CreateClientData) {
    const name = this.validateText(data.name, 'nome');
    const phone = this.validateText(data.phone, 'telefone');
    const email = this.normalizeEmail(data.email);

    const existingClient = await prisma.client.findUnique({
      where: { email },
    });

    if (existingClient) {
      throw new AppError('Email já cadastrado para outro cliente.', 409);
    }

    return prisma.client.create({
      data: { name, phone, email },
    });
  }

  async update(id: number, data: UpdateClientData) {
    const currentClient = await this.getById(id);
    const updateData: UpdateClientData = {};

    if (data.name !== undefined) {
      updateData.name = this.validateText(data.name, 'nome');
    }

    if (data.phone !== undefined) {
      updateData.phone = this.validateText(data.phone, 'telefone');
    }

    if (data.email !== undefined) {
      const email = this.normalizeEmail(data.email);

      if (email !== currentClient.email) {
        const existingClient = await prisma.client.findUnique({
          where: { email },
        });

        if (existingClient) {
          throw new AppError(
            'Email já cadastrado para outro cliente.',
            409,
          );
        }
      }

      updateData.email = email;
    }

    if (Object.keys(updateData).length === 0) {
      throw new AppError('Nenhum campo válido foi informado.', 400);
    }

    return prisma.client.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: number): Promise<void> {
    await this.getById(id);

    await prisma.client.delete({
      where: { id },
    });
  }

  private validateText(value: unknown, field: string): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new AppError(`O campo ${field} é obrigatório.`, 400);
    }

    return value.trim();
  }

  private normalizeEmail(value: unknown): string {
    const email = this.validateText(value, 'email').toLowerCase();

    if (!email.includes('@')) {
      throw new AppError('Informe um email válido.', 400);
    }

    return email;
  }
}