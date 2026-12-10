FROM node:20-alpine AS builder

WORKDIR /app
COPY portfolio/package.json portfolio/package-lock.json* ./portfolio/
RUN cd portfolio && npm install --include=optional
COPY portfolio/ ./portfolio/
RUN cd portfolio && npx vite build

FROM node:20-alpine

WORKDIR /app
COPY --from=builder /app/portfolio/dist ./portfolio/dist
COPY portfolio/api/ ./portfolio/api/
COPY for/ ./for/
COPY server.js ./
RUN npm init -y && npm pkg set type=module && npm install express@4

EXPOSE 80
CMD ["node", "server.js"]
