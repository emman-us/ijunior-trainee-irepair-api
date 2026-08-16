# iRepair

Sistema full-stack para gerenciamento de clientes e ordens de serviço, desenvolvido durante o programa de trainee da iJunior.

O projeto utiliza React, Node.js, Express, Prisma, MySQL e autenticação por JWT em cookie `httpOnly`. Com Docker Compose, o front-end, a API e o banco são iniciados juntos.

## Funcionalidades

- Cadastro e gerenciamento de clientes;
- Cadastro e gerenciamento de ordens de serviço;
- Autenticação e proteção de rotas;
- Persistência dos dados em MySQL;
- Execução completa com Docker Compose.

## Tecnologias

- **Front-end:** React, TypeScript, Vite, Axios, Tailwind CSS e Nginx;
- **Back-end:** Node.js, Express, TypeScript, Prisma, JWT e bcrypt;
- **Banco:** MySQL;
- **Infraestrutura:** Docker e Docker Compose.

## Executando com Docker

### 1. Configure o ambiente

Com o Docker Desktop aberto, execute na raiz do projeto:

```powershell
Copy-Item .env.example .env
notepad .env
```

Para o teste local, o `.env` pode conter:

```env
MYSQL_ROOT_PASSWORD=irepair_mysql_2026
MYSQL_DATABASE=irepair
JWT_SECRET=irepair_jwt_local
JWT_EXPIRES_IN=1h
NODE_ENV=development
VITE_API_URL=http://localhost:3000
```

`MYSQL_ROOT_PASSWORD` e `JWT_SECRET` são definidos por você para o ambiente local. O `.env` é ignorado pelo Git.

### 2. Inicie o projeto

```powershell
docker compose up --build
```

O terminal continuará mostrando os logs enquanto os containers estiverem rodando. Em outro PowerShell, verifique:

```powershell
docker compose ps
Invoke-RestMethod http://localhost:3000/health
```

Os serviços `db`, `api` e `client` devem estar ativos, e o health check deve retornar `ok`.

### 3. Crie o primeiro usuário

O banco começa vazio. Antes de abrir a tela de login, execute:

```powershell
$body = @{
  email = "trainee@ijunior.com"
  senha = "senha123"
} | ConvertTo-Json

Invoke-RestMethod `
  -Method Post `
  -Uri "http://localhost:3000/auth/register" `
  -ContentType "application/json" `
  -Body $body
```

### 4. Acesse o sistema

Abra [http://localhost:8080](http://localhost:8080) e entre com:

```text
E-mail: trainee@ijunior.com
Senha: senha123
```

### Encerrando

```powershell
docker compose down
```

Os dados permanecem no volume do MySQL. Para apagar também o banco:

```powershell
docker compose down -v
```

O comando com `-v` apaga usuários, clientes e ordens de serviço.

## Desenvolvimento local

Para executar apenas o MySQL no Docker:

```powershell
docker compose up -d db
```

### API

```powershell
cd api
npm install
Copy-Item .env.example .env
notepad .env
```

Configure `api/.env`:

```env
PORT=3333
DATABASE_URL=mysql://root:irepair_mysql_2026@localhost:3306/irepair
JWT_SECRET=irepair_jwt_local_2026_chave_longa
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

Depois:

```powershell
npx prisma generate
npx prisma migrate dev
npm run dev
```

### Front-end

Em outro PowerShell:

```powershell
cd client
npm install
Copy-Item .env.example .env
npm run dev
```

O front-end local usa `http://localhost:5173` e a API local usa `http://localhost:3333`.

## Endpoints

### Autenticação

| Método | Endpoint | Função |
| --- | --- | --- |
| `POST` | `/auth/register` | Cadastra um usuário. |
| `POST` | `/auth/login` | Realiza o login. |
| `POST` | `/auth/logout` | Realiza o logout. |
| `GET` | `/auth/me` | Retorna o usuário autenticado. |

### Clientes

| Método | Endpoint | Função |
| --- | --- | --- |
| `GET` | `/clients` | Lista os clientes. |
| `GET` | `/clients/:id` | Busca um cliente. |
| `POST` | `/clients` | Cadastra um cliente. |
| `PUT` | `/clients/:id` | Atualiza um cliente. |
| `DELETE` | `/clients/:id` | Remove um cliente. |

### Ordens de serviço

| Método | Endpoint | Função |
| --- | --- | --- |
| `GET` | `/service-orders` | Lista as ordens. |
| `GET` | `/service-orders/:id` | Busca uma ordem. |
| `POST` | `/service-orders` | Cadastra uma ordem. |
| `PUT` | `/service-orders/:id` | Atualiza uma ordem. |
| `DELETE` | `/service-orders/:id` | Remove uma ordem. |

As rotas de clientes e ordens de serviço exigem autenticação.

## Comandos úteis

```powershell
# Estado dos containers
docker compose ps

# Logs da API
docker compose logs -f api

# Reconstruir e iniciar
docker compose up --build

# Encerrar
docker compose down
```
