# Imagem base: Node 22 no Alpine
FROM node:22-alpine

# Diretorio de trabalho dentro do container
WORKDIR /app

# Copiar arquivos de dependencia primeiro
COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma/

# Instalar dependencias
RUN npm ci

# Gerar o Prisma Client antes de copiar o prisma.config.ts.
# A DATABASE_URL real sera injetada somente quando o container iniciar.
RUN npx prisma generate --schema=prisma/schema.prisma

# Copiar o resto do codigo
COPY . .

# Build do TypeScript
RUN npm run build

# Porta utilizada pela API
EXPOSE 3000

# Inicia a aplicação compilada usando o script definido no package.json
CMD ["npm", "start"]
