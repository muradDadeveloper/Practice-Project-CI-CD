# CI/CD Role: Multi-stage container blueprint to package backend runtime efficiently for minimal production footprint.
FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS build
WORKDIR /app
# Copy root configuration and backend package definition
COPY package.json pnpm-workspace.yaml* ./
COPY backend/package.json ./backend/
# Install dependencies using pnpm
RUN pnpm install --filter backend --prod --ignore-scripts

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Copy necessary node_modules and source files
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/backend/node_modules ./backend/node_modules
COPY backend/package.json ./backend/
COPY backend/src ./backend/src

WORKDIR /app/backend
EXPOSE 5000
CMD ["node", "src/server.js"]
