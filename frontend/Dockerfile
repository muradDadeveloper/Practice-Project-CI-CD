# CI/CD Role: Compiles React static artifacts and serves optimized SPA payloads via containerized Nginx web server instances.
FROM node:20-alpine AS build
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app
# Copy repository configuration files
COPY package.json pnpm-workspace.yaml* ./
COPY frontend/package.json ./frontend/
# Install dependencies for frontend static bundling
RUN pnpm install --filter frontend --prod=false --ignore-scripts

# Copy complete frontend workspace assets and execute production compilation
COPY frontend ./frontend
RUN pnpm --filter frontend run build

FROM nginx:alpine AS runner
# Copy static bundle output into standard Nginx html directory
COPY --from=build /app/frontend/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
