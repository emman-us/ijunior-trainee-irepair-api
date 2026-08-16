import type { Request, Response } from 'express';
import { AppError } from '../../utils/AppError';
import { ServiceOrdersService } from './service-orders.service';

const serviceOrdersService = new ServiceOrdersService();

export class ServiceOrdersController {
  async getAll(_request: Request, response: Response) {
    const serviceOrders = await serviceOrdersService.getAll();

    return response.status(200).json(serviceOrders);
  }

  async getById(request: Request, response: Response) {
    const id = this.parseId(request.params.id);
    const serviceOrder = await serviceOrdersService.getById(id);

    return response.status(200).json(serviceOrder);
  }

  async create(request: Request, response: Response) {
    const serviceOrder = await serviceOrdersService.create(request.body);

    return response.status(201).json(serviceOrder);
  }

  async update(request: Request, response: Response) {
    const id = this.parseId(request.params.id);

    const serviceOrder = await serviceOrdersService.update(
      id,
      request.body,
    );

    return response.status(200).json(serviceOrder);
  }

  async delete(request: Request, response: Response) {
    const id = this.parseId(request.params.id);

    await serviceOrdersService.delete(id);

    return response.status(204).send();
  }

  private parseId(value: string | string[]): number {
    if (Array.isArray(value)) {
      throw new AppError('ID de ordem de serviço inválido.', 400);
    }

    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError('ID de ordem de serviço inválido.', 400);
    }

    return id;
  }
}