# Imagem base: Node 22 no Alpine
FROM node:22-alpine

# Diretorio de trabalho dentro do container
WORKDIR /app

# Copiar arquivos de dependencia primeiro
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependencias
RUN npm ci

# Gerar o Prisma Client
RUN npx prisma generate

# Copiar o resto do codigo
COPY . .

# Build do TypeScript
RUN npm run build

# Porta utilizada pela API
EXPOSE 3000

# Inicia a aplicação
CMD ["node", "dist/index.js"]