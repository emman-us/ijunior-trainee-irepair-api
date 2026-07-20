// Importa os hooks usados para guardar estado e carregar dados externos.
import { useEffect, useState } from 'react';
import { NewServiceForm } from '../components/NewServiceForm';
import { ServiceCard } from '../components/ServiceCard';
import { getAllClients } from '../services/clientService';

import {
  createServiceOrder,
  deleteServiceOrder,
  getAllServiceOrders,
} from '../services/serviceOrderService';

import type {
  Client,
  CreateServiceOrderData,
  ServiceOrder,
} from '../types';

// Procura o nome do cliente relacionado ao clientId de uma ordem.
function getClientName(clients: Client[], clientId: number): string {
  // find devolve o primeiro cliente com ID correspondente ou undefined.
  const client = clients.find((item) => item.id === clientId);
  // Usa o nome encontrado ou um texto com o ID.
  return client?.name ?? `Cliente #${clientId}`;
}

// Declara e exporta a página de ordens de serviço.
export const ServiceOrdersPage = () => {
  // Guarda a lista de ordens recebida da API.
  const [serviceOrders, setServiceOrders] = useState<ServiceOrder[]>([]);
  // Guarda a lista de clientes usada no select e na exibição dos nomes.
  const [clients, setClients] = useState<Client[]>([]);
  // Controla a mensagem que ]e exibida durante o primeiro carregamento.
  const [isLoading, setIsLoading] = useState(true);
  
  const [error, setError] = useState<string | null>(null);

  // Carrega os dados assim que a página aparece.
  useEffect(() => {
    // Declara uma função async interna para poder usar await.
    async function loadPageData() {

      try {
        
        const serviceOrderData = await getAllServiceOrders(); // Aguarda a API devolver todas as ordens.
        const clientData = await getAllClients(); // Depois, aguarda a API devolver todos os clientes.
        setServiceOrders(serviceOrderData);
        setClients(clientData);
      
      } catch {
        setError('Não foi possível carregar as ordens de serviço.');
      
      } finally {
        setIsLoading(false);
      }
    }

    loadPageData();
  // O array vazio faz o efeito acontecer na construcao da página.
  }, []);

  // Recebe os dados do formulário e tenta criar uma ordem na API.
  async function handleAddServiceOrder(
    // O parâmetro segue o formato do corpo do POST.
    data: CreateServiceOrderData,
  // A Promise resolve com true ou false para orientar o formulário.
  ): Promise<boolean> {
    // Inicia o tratamento da criação.
    try {
      // Limpa um erro anterior antes de uma nova tentativa.
      setError(null);
      // Aguarda o POST e guarda o objeto completo devolvido pela API.
      const createdServiceOrder = await createServiceOrder(data);
      // Cria um novo array com as ordens anteriores e a nova ordem.
      setServiceOrders((currentServiceOrders) => [
        // Copia os itens do estado anterior para manter a imutabilidade.
        ...currentServiceOrders,
        // Adiciona ao final o objeto criado pela API.
        createdServiceOrder,
      ]);
      return true;
    } catch {
      setError('Não foi possível cadastrar a ordem de serviço.');
      return false;
    }
  }

  // Recebe o ID selecionado no card e tenta remover a ordem correspondente.
  async function handleDeleteServiceOrder(id: number) {
    try {
      setError(null);

      await deleteServiceOrder(id);
      // Atualiza o estado somente depois que a API confirma a remoção.
      setServiceOrders((currentServiceOrders) =>
        // Cria um array sem a ordem cujo ID foi removido.
        currentServiceOrders.filter((serviceOrder) => serviceOrder.id !== id),
      );
    
    } catch {
      setError('Não foi possível remover a ordem de serviço.');
    }
  }

  // Retorna toda a interface da página.
  return (
    
    <main className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-6 p-4 md:grid-cols-3">
      <section className="md:col-span-1">
        <NewServiceForm
          clients={clients}
          onAddServiceOrder={handleAddServiceOrder}
        />
      </section>

      <section className="flex flex-col gap-4 md:col-span-2">
      
        <h2 className="text-xl font-bold text-zinc-800">Ordens de Serviço</h2>

        {/* Exibe uma mensagem somente quando error contém uma string. */}
        {error && (
          <p className="border border-red-200 bg-red-50 p-3 text-red-700">
            {/* Mostra o texto armazenado no estado de erro. */}
            {error}
          </p>
        )}

        {/* Alterna entre carregamento, estado vazio e lista de ordens. */}
        {isLoading ? (
        
          <p className="text-zinc-500">Carregando ordens de serviço...</p>
        ) : serviceOrders.length === 0 ? (
          // Aparece quando o carregamento terminou, mas o array está vazio.
          <p className="text-zinc-500">Nenhuma ordem de serviço registrada.</p>
        ) : (
          // Percorre o array quando existe pelo menos uma ordem.
          serviceOrders.map((serviceOrder) => (
            // Cria um card com a ordem, o nome do cliente e a função de remoção.
            <ServiceCard
              key={serviceOrder.id}
              serviceOrder={serviceOrder}
              clientName={getClientName(clients, serviceOrder.client_id)}
              onDelete={handleDeleteServiceOrder}
            />
          ))
        )}
      </section>
    </main>
  );
};
