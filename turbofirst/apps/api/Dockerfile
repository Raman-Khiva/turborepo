FROM node:24.14-slim

WORKDIR /app 

RUN corepack enable

COPY . . 

RUN pnpm install

WORKDIR ./app/apps/api 

EXPOSE 5000

CMD ["pnpm","dev"]
