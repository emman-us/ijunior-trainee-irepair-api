# iRepair

Single Page Application desenvolvida durante a Semana 6 do processo de trainee da iJunior. O projeto continua o trabalho iniciado na Semana 5 e transforma o dashboard do iRepair em uma aplicação com múltiplas páginas e dados integrados a uma API.

## Funcionalidades

- Dashboard com as ordens de serviço registradas na API;
- página de clientes;
- cadastro e remoção de clientes;
- página de ordens de serviço;
- cadastro e remoção de ordens de serviço;
- seleção de um cliente existente ao criar uma nova ordem;
- navegação entre páginas sem recarregar o navegador;
- mensagens de carregamento, lista vazia e erro;
- layout compartilhado entre todas as páginas.

## Tecnologias utilizadas

- React;
- TypeScript;
- Vite;
- React Router;
- Axios;
- Tailwind CSS;
- ESLint.

## Pré-requisitos

Para executar o projeto, é necessário ter o Node.js e o npm instalados. O projeto foi desenvolvido e testado com:

## Como executar o projeto

1. Clone este repositório e entre na pasta do projeto:

```bash
git clone URL_DO_REPOSITORIO
cd NOME_DA_PASTA
```

2. Instale as dependências:

```bash
npm install
```

3. Abra o arquivo `src/services/api.ts` e substitua o texto `PASTE_YOUR_TOKEN_HERE` pelo seu token pessoal da API:

```ts
const apiToken = 'SEU_TOKEN_AQUI';
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra no navegador o endereço exibido no terminal.
