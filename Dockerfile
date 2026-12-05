FROM node:20-slim

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --include=dev || npm install

COPY . .
RUN npm run build && npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 8080

CMD ["npm", "start"]
