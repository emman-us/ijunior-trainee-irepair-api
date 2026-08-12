// Importa o hook useState, usado para guardar os valores atuais dos campos.
import { useState } from 'react';
import type { FormEvent } from 'react';
import type {
  Client,
  CreateServiceOrderData,
  ServiceOrderStatus,
} from '../types';

// Define o contrato das informações que esse componente vai receber do componente pai.
interface NewServiceFormProps {
  clients: Client[];
  // Função assíncrona que tenta criar a OS e informa se a operação funcionou.
  onAddServiceOrder: (data: CreateServiceOrderData) => Promise<boolean>;
}

// Declara e exporta o componente do formulário como uma arrow function.
export const NewServiceForm = ({
  // Retira clients do objeto de props.
  clients,
  // Retira onAddServiceOrder do objeto de props.
  onAddServiceOrder,
}: NewServiceFormProps) => {

  const [clientId, setClientId] = useState('');
  const [device, setDevice] = useState('');
  const [issue, setIssue] = useState('');
  const [status, setStatus] = useState<ServiceOrderStatus>('open');

  // Trata o envio do formulário e espera a criação terminar.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Impede que o navegador recarregue a página ao enviar o formulário.
    event.preventDefault();

    // Envia os valores atuais para a função de criação recebida por props.
    const wasCreated = await onAddServiceOrder({
      // Converte o ID de string para number.
      clientId: Number(clientId),
      device,
      issue,
      status,
    });

    // Interrompe a função se a API não criar a ordem.
    if (!wasCreated) return;

    // Limpeza.
    setClientId('');
    setDevice('');
    setIssue('');
    setStatus('open');
  }

  // Retorna a interface visual do formulário.
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border bg-gray-50 p-4 shadow-md"
    >
   
      <h2 className="text-lg font-bold text-zinc-700">Nova Ordem de Serviço</h2>

      <select
        value={clientId}
        onChange={(event) => setClientId(event.target.value)}
        className="w-full rounded border bg-white p-2"
        required
      >
      
        <option value="">Selecione um cliente</option>
        {/* Cria uma option para cada cliente recebido na prop clients. */}
        {clients.map((client) => (
          // O ID serve como key do React e também como valor real da opção.
          <option key={client.id} value={client.id}>
            {/* O usuário ve o nome, não o ID. */}
            {client.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Modelo do Dispositivo"
        value={device}
        onChange={(event) => setDevice(event.target.value)}
        className="w-full rounded border p-2"
        required
      />

      <input
        type="text"
        placeholder="Defeito do Dispositivo"
        value={issue}
        onChange={(event) => setIssue(event.target.value)}
        className="w-full rounded border p-2"
        required
      />

      <select
        value={status}
        onChange={(event) =>
          setStatus(event.target.value as ServiceOrderStatus)
        }
        className="w-full rounded border bg-white p-2"
      >
        {/* O texto é para o usuário; o value é o valor esperado pela API. */}
        <option value="open">Aberto</option>
        <option value="in_progress">Em andamento</option>
        <option value="done">Finalizado</option>
      </select>

      <button
        type="submit"
        disabled={clients.length === 0}
        className="bg-blue-600 px-4 py-2 font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
      >
        Salvar OS
      </button>

      {clients.length === 0 && (
        <p className="text-sm text-zinc-500">
          Cadastre um cliente antes de criar uma ordem.
        </p>
      )}
    </form>
  );
};
