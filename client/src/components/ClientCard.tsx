import type { Client } from '../types';

interface ClientCardProps {
  client: Client;
  onDelete: (id: number) => void;
}

export const ClientCard = ({ client, onDelete }: ClientCardProps) => {
  return (
    <article className="flex items-start justify-between gap-4 border bg-gray-50 p-4 shadow-sm">
      <div>
        <h3 className="text-lg font-bold text-zinc-800">{client.name}</h3>
        <p className="text-sm text-zinc-600">{client.phone}</p>
        <p className="text-sm text-zinc-600">{client.email}</p>
      </div>

      <button
        type="button"
        onClick={() => onDelete(client.id)}
        className="text-sm font-semibold text-red-600 hover:text-red-800"
      >
        Remover
      </button>
    </article>
  );
};
