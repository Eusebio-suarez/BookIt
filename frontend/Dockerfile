# Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

# Enable corepack for pnpm support
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# VITE_API_URL uses a relative path (/api) so the built JS
# calls /api/... which nginx then proxies to backend:8080/
# This is the correct pattern for a containerized Vite SPA.
ENV VITE_API_URL=/api

RUN pnpm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Install curl for healthcheck
RUN apk add --no-cache curl

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
