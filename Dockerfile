FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production

# Copiés avant le code : la couche « npm ci » reste en cache tant que les dépendances ne changent pas
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

COPY src ./src
COPY public ./public

USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
