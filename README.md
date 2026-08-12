# iRepair

Sistema de gerenciamento de clientes e ordens de serviço desenvolvido durante a Semana 9 do programa de trainee da iJunior.

O projeto evolui o front-end criado na Semana 6 para um monorepo com uma API própria, persistência em MySQL e autenticação por JWT armazenado em cookie `httpOnly`.

## Funcionalidades

- Cadastro, listagem, atualização e remoção de clientes;
- Cadastro, listagem, atualização e remoção de ordens de serviço;
- Persistência dos dados em MySQL com Prisma;
- Cadastro e login de usuários;
- Autenticação com JWT;
- Armazenamento do token em cookie `httpOnly`;
- Recuperação da sessão após recarregar a página;
- Proteção das rotas da API com middleware;
- Proteção das páginas internas com `PrivateRoute`;
- Logout pelo front-end.

## Tecnologias

### Front-end

- React;
- TypeScript;
- Vite;
- React Router;
- Axios;
- Tailwind CSS.

### Back-end

- Node.js;
- TypeScript;
- Express;
- Prisma;
- MySQL;
- JWT;
- bcrypt;
- CORS;
- cookies `httpOnly`.

## Estrutura

```text
irepair/
├── api/
│   ├── prisma/
│   └── src/
│       ├── @types/
│       ├── config/
│       ├── domains/
│       │   ├── auth/
│       │   ├── clients/
│       │   └── service-orders/
│       ├── middlewares/
│       └── utils/
├── client/
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       └── types/
├── .gitignore
└── README.md
```

## Configuração do back-end

Entre na pasta da API:

```bash
cd api
```

Instale as dependências:

```bash
npm install
```

Copie `.env.example` para `.env` e configure:

```env
PORT=3333
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/irepair_db"
JWT_SECRET="SEU_SECRET_ALEATORIO"
JWT_EXPIRES_IN="1h"
NODE_ENV="development"
```

O arquivo `.env` contém informações sensíveis e não deve ser enviado ao Git.

Gere o Prisma Client e aplique as migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Inicie a API:

```bash
npm run dev
```

A API será executada em:

```text
http://localhost:3333
```

## Configuração do front-end

Em outro terminal, entre na pasta do cliente:

```bash
cd client
```

Instale as dependências:

```bash
npm install
```

Copie `.env.example` para `.env` e configure:

```env
VITE_API_URL=http://localhost:3333
```

Inicie o front-end:

```bash
npm run dev
```

A aplicação normalmente será executada em:

```text
http://localhost:5173
```

## Primeiro usuário

A aplicação possui tela de login, mas o primeiro usuário deve ser cadastrado pela API.

Envie pelo Postman:

```text
POST http://localhost:3333/auth/register
```

Body em JSON:

```json
{
  "email": "trainee@ijunior.com",
  "senha": "senha123"
}
```

Depois, use essas credenciais na tela de login.

## Endpoints

### Autenticação

| Método | Endpoint | Função |
| --- | --- | --- |
| `POST` | `/auth/register` | Cadastra um usuário |
| `POST` | `/auth/login` | Valida as credenciais e cria o cookie |
| `POST` | `/auth/logout` | Remove o cookie de autenticação |
| `GET` | `/auth/me` | Retorna o usuário autenticado |

### Clientes

| Método | Endpoint | Função |
| --- | --- | --- |
| `GET` | `/clients` | Lista os clientes |
| `GET` | `/clients/:id` | Busca um cliente |
| `POST` | `/clients` | Cadastra um cliente |
| `PUT` | `/clients/:id` | Atualiza um cliente |
| `DELETE` | `/clients/:id` | Remove um cliente |

### Ordens de serviço

| Método | Endpoint | Função |
| --- | --- | --- |
| `GET` | `/service-orders` | Lista as ordens |
| `GET` | `/service-orders/:id` | Busca uma ordem |
| `POST` | `/service-orders` | Cadastra uma ordem |
| `PUT` | `/service-orders/:id` | Atualiza uma ordem |
| `DELETE` | `/service-orders/:id` | Remove uma ordem |

As rotas de clientes e ordens de serviço exigem um cookie de autenticação válido.

## Scripts

### API

```bash
npm run dev
npm run build
npm start
npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio
```

### Cliente

```bash
npm run dev
npm run build
npm run lint
npm run preview
```