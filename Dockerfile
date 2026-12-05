FROM node:20-slim

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm config set legacy-peer-deps true && \
    if [ -f package-lock.json ]; then npm ci --include=dev --no-audit --no-fund; else npm install --no-audit --no-fund; fi

COPY . .
RUN npm run build && npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 8080

CMD ["npm", "start"]
