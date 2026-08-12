// Importa os hooks que controlam estado e efeitos colaterais.
import { useEffect, useState } from 'react';
import { ServiceCard } from '../components/ServiceCard';
import { getAllClients } from '../services/clientService';
import { getAllServiceOrders } from '../services/serviceOrderService';

import type { Client, ServiceOrder } from '../types';

// Recebe a lista de clientes e procura o nome relacionado ao clientId da ordem.
function getClientName(clients: Client[], clientId: number): string {
  // find retorna o primeiro cliente cujo ID corresponde ao ID recebido.
  const client = clients.find((item) => item.id === clientId);
  // Retorna o nome encontrado ou um texto se o cliente não existir na lista.
  return client?.name ?? `Cliente #${clientId}`;
}

// Declara e exporta a página inicial do sistema.
export const DashboardPage = () => {
  
  const [serviceOrders, setServiceOrders] = useState<ServiceOrder[]>([]); // Guarda todas as ordens recebidas da API.
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);  // Começa como true porque os dados ainda precisam ser carregados.
  const [error, setError] = useState<string | null>(null);

  // Faz o search inicial quando a página é construida.
  useEffect(() => {
    // Cria uma função async interna para poder usar await corretamente.
    async function loadDashboard() {
      // Inicia o bloco das requisições que podem falhar.
      try {
    
        const serviceOrderData = await getAllServiceOrders(); // Aguarda a lista de ordens de serviço.
        const clientData = await getAllClients(); // Depois, aguarda a lista de clientes.
        setServiceOrders(serviceOrderData);
        setClients(clientData);

      } catch {
        setError('Não foi possível carregar o dashboard.');
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboard();
  // O array vazio limita o efeito à montagem desta página.
  }, []);

  // Retorna o conteúdo visual do Dashboard.
  return (
    <main className="mx-auto mt-6 max-w-5xl p-4">
      <h2 className="mb-4 text-xl font-bold text-zinc-800">
        Dashboard de Acompanhamento
      </h2>

      {isLoading ? (
        // Mostra esta mensagem enquanto o carregamento inicial está ativo.
        <p className="text-zinc-500">Carregando ordens de serviço...</p>
      ) : error ? (
        // Se o loading terminou e existe erro, mostra a mensagem de erro.
        <p className="border border-red-200 bg-red-50 p-3 text-red-700">
          {error}
        </p>
      ) : serviceOrders.length === 0 ? (
        // Sem loading, sem erro e sem ordens, mostra o estado vazio.
        <p className="text-zinc-500">Nenhuma ordem de serviço registrada.</p>
      ) : (
        // Quando há ordens, cria o contêiner que organizará os cards.
        <div className="flex flex-col gap-4">
          {/* Percorre o array e cria um ServiceCard para cada ordem. */}
          {serviceOrders.map((serviceOrder) => (
            <ServiceCard
              key={serviceOrder.id}
              serviceOrder={serviceOrder}
              clientName={getClientName(clients, serviceOrder.client_id)}
            />
          ))}
        </div>
      )}
    </main>
  );
};
