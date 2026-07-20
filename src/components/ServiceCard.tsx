import type { ServiceOrder } from '../types';

interface ServiceCardProps {
  serviceOrder: ServiceOrder;
  clientName: string;
  onDelete?: (id: number) => void;
}

export const ServiceCard = ({
  serviceOrder,
  clientName,
  onDelete,
}: ServiceCardProps) => {
  const statusClass =
    serviceOrder.status === 'open'
      ? 'bg-green-200 text-green-800'
      : serviceOrder.status === 'in_progress'
        ? 'bg-yellow-200 text-yellow-800'
        : 'bg-zinc-200 text-zinc-800';

  const statusLabel =
    serviceOrder.status === 'open'
      ? 'Aberto'
      : serviceOrder.status === 'in_progress'
        ? 'Em andamento'
        : 'Finalizado';

  return (
    <article className="flex items-start justify-between gap-4 border bg-gray-50 p-4 shadow-sm">
      <div>
        <h3 className="text-lg font-bold text-zinc-800">{clientName}</h3>
        <p className="text-sm text-zinc-600">
          <strong>Dispositivo:</strong> {serviceOrder.device}
        </p>
        <p className="text-sm text-zinc-600">
          <strong>Defeito:</strong> {serviceOrder.issue}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass}`}>
          {statusLabel}
        </span>

        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(serviceOrder.id)}
            className="text-sm font-semibold text-red-600 hover:text-red-800"
          >
            Remover
          </button>
        )}
      </div>
    </article>
  );
};
