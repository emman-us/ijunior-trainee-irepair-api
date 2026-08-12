import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateClientData } from '../types';

interface NewClientFormProps {
  onAddClient: (data: CreateClientData) => Promise<boolean>;
}

export const NewClientForm = ({ onAddClient }: NewClientFormProps) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const wasCreated = await onAddClient({ name, phone, email });

    if (!wasCreated) return;

    setName('');
    setPhone('');
    setEmail('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border bg-gray-50 p-4 shadow-md"
    >
      <h2 className="text-lg font-bold text-zinc-700">Novo Cliente</h2>

      <input
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="w-full rounded border p-2"
        required
      />
      <input
        type="tel"
        placeholder="Telefone"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        className="w-full rounded border p-2"
        required
      />
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full rounded border p-2"
        required
      />

      <button
        type="submit"
        className="bg-blue-600 px-4 py-2 font-bold text-white transition-colors hover:bg-blue-700"
      >
        Salvar Cliente
      </button>
    </form>
  );
};
