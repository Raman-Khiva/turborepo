FROM node:24.14-alpine AS base 
WORKDIR /app 
RUN corepack enable 

FROM base AS pruner 
COPY . . 
RUN pnpm dlx turbo prune api --docker 

FROM base AS installer 
WORKDIR /app 
COPY --from=pruner /app/out/json/ ./ 
RUN pnpm install --frozen-lockfile 

FROM base AS runner 
WORKDIR /app 
COPY --from=pruner /app/out/full/ ./ 
COPY --from=installer /app/node_modules ./node_modules  

EXPOSE 5000

CMD ["pnpm","--filter","api","dev"]










