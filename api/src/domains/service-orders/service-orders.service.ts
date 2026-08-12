import { ServiceOrderStatus } from '../../../generated/prisma/client';
import { prisma } from '../../config/prismaClient';
import { AppError } from '../../utils/AppError';

interface CreateServiceOrderData {
  clientId: number;
  device: string;
  issue: string;
  status?: ServiceOrderStatus;
}

interface UpdateServiceOrderData {
  clientId?: number;
  device?: string;
  issue?: string;
  status?: ServiceOrderStatus;
}

export class ServiceOrdersService {
  async getAll() {
    return prisma.serviceOrder.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async getById(id: number) {
    const serviceOrder = await prisma.serviceOrder.findUnique({
      where: { id },
    });

    if (!serviceOrder) {
      throw new AppError('Ordem de serviço não encontrada.', 404);
    }

    return serviceOrder;
  }

  async create(data: CreateServiceOrderData) {
    const clientId = this.validateClientId(data.clientId);
    const device = this.validateText(data.device, 'dispositivo');
    const issue = this.validateText(data.issue, 'defeito');
    const status =
      data.status === undefined
        ? ServiceOrderStatus.open
        : this.validateStatus(data.status);

    await this.ensureClientExists(clientId);

    return prisma.serviceOrder.create({
      data: {
        client_id: clientId,
        device,
        issue,
        status,
      },
    });
  }

  async update(id: number, data: UpdateServiceOrderData) {
    await this.getById(id);

    const updateData: {
      client_id?: number;
      device?: string;
      issue?: string;
      status?: ServiceOrderStatus;
    } = {};

    if (data.clientId !== undefined) {
      const clientId = this.validateClientId(data.clientId);

      await this.ensureClientExists(clientId);
      updateData.client_id = clientId;
    }

    if (data.device !== undefined) {
      updateData.device = this.validateText(
        data.device,
        'dispositivo',
      );
    }

    if (data.issue !== undefined) {
      updateData.issue = this.validateText(data.issue, 'defeito');
    }

    if (data.status !== undefined) {
      updateData.status = this.validateStatus(data.status);
    }

    if (Object.keys(updateData).length === 0) {
      throw new AppError('Nenhum campo válido foi informado.', 400);
    }

    return prisma.serviceOrder.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: number): Promise<void> {
    await this.getById(id);

    await prisma.serviceOrder.delete({
      where: { id },
    });
  }

  private async ensureClientExists(clientId: number): Promise<void> {
    const client = await prisma.client.findUnique({
      where: { id: clientId },
      select: { id: true },
    });

    if (!client) {
      throw new AppError('Cliente não encontrado.', 404);
    }
  }

  private validateClientId(value: unknown): number {
    if (
      typeof value !== 'number' ||
      !Number.isInteger(value) ||
      value <= 0
    ) {
      throw new AppError('ID de cliente inválido.', 400);
    }

    return value;
  }

  private validateText(value: unknown, field: string): string {
    if (typeof value !== 'string' || !value.trim()) {
      throw new AppError(`O campo ${field} é obrigatório.`, 400);
    }

    return value.trim();
  }

  private validateStatus(value: unknown): ServiceOrderStatus {
    if (
      typeof value !== 'string' ||
      !Object.values(ServiceOrderStatus).includes(
        value as ServiceOrderStatus,
      )
    ) {
      throw new AppError('Status de ordem de serviço inválido.', 400);
    }

    return value as ServiceOrderStatus;
  }
}