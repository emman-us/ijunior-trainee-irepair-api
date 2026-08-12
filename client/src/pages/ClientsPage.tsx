// Importa os hooks usados para guardar o estado e executar o código depois da página aparecer.
import { useEffect, useState } from 'react';
import { ClientCard } from '../components/ClientCard';
import { NewClientForm } from '../components/NewClientForm';

import {
  createClient,
  deleteClient,
  getAllClients,
} from '../services/clientService';
// Importa os tipos que descrevem um cliente.
import type { Client, CreateClientData } from '../types';

// Declara e exporta a página de clientes como uma arrow function.
export const ClientsPage = () => {
  // Guarda a lista de clientes recebida da API; começa com um array vazio.
  const [clients, setClients] = useState<Client[]>([]);
  // Indica se o primeiro carregamento da lista ainda está acontecendo.
  const [isLoading, setIsLoading] = useState(true);
  // Guarda uma mensagem de erro ou null quando não existe erro.
  const [error, setError] = useState<string | null>(null);

  //Faz o carregamento inicial depois que o componente aparece na tela.
  useEffect(() => {
    // Cria uma função async interna porque o callback do useEffect não deve ser async.
    async function loadClients() {
      // Inicia o bloco que pode gerar um erro durante a requisição.
      try {
        // Aguarda o service buscar todos os clientes na API.
        const data = await getAllClients();
        // Coloca o array recebido dentro do estado clients.
        setClients(data);
      // Executa se a Promise de getAllClients for rejeitada.
      } catch {
        setError('Não foi possível carregar os clientes.');
      // Executa tanto em caso de sucesso ou erro.
      } finally {
        setIsLoading(false);
      }
    }

    loadClients();
  // O array vazio faz este efeito acontecer no momento da construcao da página.
  }, []);

  // Recebe os dados do formulário, cria o cliente e informa se houve sucesso.
  async function handleAddClient(data: CreateClientData): Promise<boolean> {

    try {
      // Limpa uma mensagem de erro anterior antes de tentar novamente.
      setError(null);
      // Aguarda o POST e guarda o cliente completo devolvido pela API.
      const createdClient = await createClient(data);
      // Cria um novo array com os clientes anteriores e o novo cliente.
      setClients((currentClients) => [...currentClients, createdClient]);
      return true;

    } catch {
      setError('Não foi possível cadastrar o cliente.');
      // Informa ao formulário que ele não deve limpar os campos.
      return false;
    }
  }

  // Recebe o ID clicado no ClientCard e remove o cliente correspondente.
  async function handleDeleteClient(id: number) {
    // Operação assíncrona de remoção.
    try {
      // Limpa uma mensagem de erro anterior.
      setError(null);
      // Aguarda a confirmação do DELETE na API.
      await deleteClient(id);
      // Substitui o estado por um novo array que não contém o ID que foi removido.
      setClients((currentClients) =>
        // filter mantém somente os clientes cujo ID é diferente do ID removido.
        currentClients.filter((client) => client.id !== id),
      );
    } catch {
      setError('Não foi possível remover o cliente.');
    }
  }

  // Retorna a interface completa da página.
  return (
    <main className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-6 p-4 md:grid-cols-3">
      <section className="md:col-span-1">
        {/* Entrega handleAddClient ao formulário por meio da prop onAddClient. */}
        <NewClientForm onAddClient={handleAddClient} />
      </section>

      <section className="flex flex-col gap-4 md:col-span-2">
        
        <h2 className="text-xl font-bold text-zinc-800">Clientes</h2>

        {error && (
          <p className="border border-red-200 bg-red-50 p-3 text-red-700">
      
            {error}
          </p>
        )}

        {/* Escolhe entre loading, lista vazia ou lista de cards. */}
        {isLoading ? (
          
          <p className="text-zinc-500">Carregando clientes...</p>
        ) : clients.length === 0 ? (
          
          <p className="text-zinc-500">Nenhum cliente cadastrado.</p>
        ) : (
          
          clients.map((client) => (
            // Cria um card com key estável, dados do cliente e função de remoção.
            <ClientCard
              key={client.id}
              client={client}
              onDelete={handleDeleteClient}
            />
          ))
        )}
      </section>
    </main>
  );
};
