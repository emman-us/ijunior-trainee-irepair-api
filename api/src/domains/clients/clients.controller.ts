import type { Request, Response } from 'express';
import { AppError } from '../../utils/AppError';
import { ClientsService } from './clients.service';

const clientsService = new ClientsService();

export class ClientsController {
  async getAll(_request: Request, response: Response) {
    const clients = await clientsService.getAll();

    return response.status(200).json(clients);
  }

  async getById(request: Request, response: Response) {
    const id = this.parseId(request.params.id);
    const client = await clientsService.getById(id);

    return response.status(200).json(client);
  }

  async create(request: Request, response: Response) {
    const client = await clientsService.create(request.body);

    return response.status(201).json(client);
  }

  async update(request: Request, response: Response) {
    const id = this.parseId(request.params.id);
    const client = await clientsService.update(id, request.body);

    return response.status(200).json(client);
  }

  async delete(request: Request, response: Response) {
    const id = this.parseId(request.params.id);

    await clientsService.delete(id);

    return response.status(204).send();
  }

  private parseId(value: string | string[]): number {
  if (Array.isArray(value)) {
    throw new AppError('ID de cliente inválido.', 400);
  }

  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('ID de cliente inválido.', 400);
  }

  return id;
}
}