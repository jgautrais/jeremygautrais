FROM node:22-bookworm-slim

WORKDIR /srv
ENV NODE_ENV=production

COPY package.json package-lock.json* ./
RUN npm install --omit=dev

COPY server.mjs ./

USER node
EXPOSE 3000
CMD ["node", "server.mjs"]
